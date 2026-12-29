/**
 * 单源同步脚本：把 7 份 JS 数据/模块一键内联进 v2.html 的 #embedded-data-fallback
 * 注意：绝不修改原版 V1（index.html）。
 * 用法：node sync.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const v2Path = path.join(__dirname, "v2.html");

const MODULES = [
  { file: "data.js", global: "UI_GLOSSARY_DATA" },
  { file: "examples.js", global: "UI_GLOSSARY_EXAMPLES" },
  { file: "gallery.js", global: "UI_GLOSSARY_GALLERY" },
  { file: "previews.js", global: "UI_GLOSSARY_PREVIEWS" },
  { file: "demos.js", global: "UI_GLOSSARY_DEMOS" },
  { file: "search.js", global: "UI_GLOSSARY_SEARCH" },
  { file: "annotator.js", global: "UI_GLOSSARY_ANNOTATOR" },
];

const readEsc = (name) =>
  fs.readFileSync(path.join(__dirname, name), "utf-8").replace(/<\/script/gi, "<\\/script");

const inner = MODULES.map(
  (m) => `if (!window.${m.global}) {\n${readEsc(m.file)}\n}`
).join("\n");

const block = `<script id="embedded-data-fallback">\n${inner}\n</script>`;
let html = fs.readFileSync(v2Path, "utf-8");

const placeholder = "<!-- EMBEDDED_FALLBACK_PLACEHOLDER -->";
const existingRe = /<script id="embedded-data-fallback">[\s\S]*?<\/script>/i;
if (html.includes(placeholder)) {
  html = html.replace(placeholder, block);
} else if (existingRe.test(html)) {
  html = html.replace(existingRe, block);
} else {
  throw new Error("v2.html 中未找到 EMBEDDED_FALLBACK_PLACEHOLDER 或 #embedded-data-fallback");
}

fs.writeFileSync(v2Path, html, "utf-8");

// 同步 4 份 Markdown 到 reader.html 的离线兜底块（绝不碰 V1 index.html）
const readerPath = path.join(__dirname, "reader.html");
const DOC_FILES = ["quick-guide.md", "software-cases.md", "encyclopedia.md", "README.md"];
let readerSynced = 0;
if (fs.existsSync(readerPath)) {
  const docsObj = {};
  for (const f of DOC_FILES) {
    const p = path.join(__dirname, f);
    if (fs.existsSync(p)) docsObj[f] = fs.readFileSync(p, "utf-8");
  }
  const safeJson = JSON.stringify(docsObj).replace(/<\/script/gi, "<\\/script");
  const docsBlock = `<script id="embedded-docs-fallback">\nwindow.UI_GLOSSARY_DOCS = ${safeJson};\n</script>`;
  let rHtml = fs.readFileSync(readerPath, "utf-8");
  const rPlaceholder = "<!-- EMBEDDED_DOCS_PLACEHOLDER -->";
  const rExisting = /<script id="embedded-docs-fallback">[\s\S]*?<\/script>/i;
  if (rHtml.includes(rPlaceholder)) rHtml = rHtml.replace(rPlaceholder, docsBlock);
  else if (rExisting.test(rHtml)) rHtml = rHtml.replace(rExisting, docsBlock);
  else throw new Error("reader.html 中未找到 EMBEDDED_DOCS_PLACEHOLDER 或 #embedded-docs-fallback");
  fs.writeFileSync(readerPath, rHtml, "utf-8");
  readerSynced = Object.keys(docsObj).length;
}

console.log(JSON.stringify({
  synced: MODULES.map((m) => m.file),
  v2Bytes: fs.statSync(v2Path).size,
  readerDocs: readerSynced,
  readerBytes: fs.existsSync(readerPath) ? fs.statSync(readerPath).size : 0,
}));
