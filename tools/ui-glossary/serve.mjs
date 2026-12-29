/**
 * Vibe Coding UI 词典 — 零依赖本地服务与多厂商多模态代理
 * - 默认仅监听 127.0.0.1:4173（传 --lan 可在局域网供手机对照访问）
 * - 支持读取本机 .env.local（绝不打印 Key、提示词或图片内容）
 * - 兼容 V1 的 POST /api/ark + V2 统一的 POST /api/vision（OpenAI 兼容 & Anthropic 原生协议）
 * - SSRF 防护：允许公网 HTTPS 官方/中转接口与本机 localhost / 127.0.0.1，拒绝内网与云元数据地址
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const IS_LAN = process.argv.includes("--lan");
const HOST = IS_LAN ? "0.0.0.0" : "127.0.0.1";
const MAX_BODY = 10 * 1024 * 1024; // 10 MB

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8",
};

function loadEnvLocal() {
  const envPath = path.join(__dirname, ".env.local");
  const out = {};
  if (!fs.existsSync(envPath)) return out;
  try {
    const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq <= 0) continue;
      const k = line.slice(0, eq).trim();
      let v = line.slice(eq + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      if (v) out[k] = v;
    }
  } catch {}
  return out;
}

const ENV_LOCAL = loadEnvLocal();
const LOCAL_CFG_PATH = path.join(__dirname, ".local-config.json");

function isLoopbackReq(req) {
  const addr = String(req.socket?.remoteAddress || "");
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}

function readLocalConfig() {
  if (!fs.existsSync(LOCAL_CFG_PATH)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(LOCAL_CFG_PATH, "utf-8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalConfig(obj) {
  try {
    fs.writeFileSync(LOCAL_CFG_PATH, JSON.stringify(obj, null, 2), { encoding: "utf-8", mode: 0o600 });
  } catch {}
}

function maskKey(k) {
  const s = String(k || "").trim();
  if (!s) return "";
  const tail = s.slice(-4);
  if (/^sk-/i.test(s)) return `sk-••••${tail}`;
  return `••••${tail}`;
}

function handleGetLocalConfig(req, res) {
  if (!isLoopbackReq(req)) {
    return sendJson(res, 403, { error: "仅允许本机回环地址读取本地配置。" });
  }
  const cfg = readLocalConfig();
  sendJson(res, 200, {
    ok: true,
    config: {
      protocol: cfg.protocol === "anthropic" ? "anthropic" : "openai",
      baseUrl: String(cfg.baseUrl || ""),
      model: String(cfg.model || ""),
      thinking: ["off", "low", "medium", "high"].includes(cfg.thinking) ? cfg.thinking : "low",
      connOk: Boolean(cfg.connOk),
      hasKey: Boolean(cfg.key),
      keyMask: maskKey(cfg.key),
    },
  });
}

async function handleSaveLocalConfig(req, res) {
  if (!isLoopbackReq(req)) {
    return sendJson(res, 403, { error: "仅允许本机回环地址保存本地配置。" });
  }
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, { error: err.message });
  }
  const prev = readLocalConfig();
  const rawKey = typeof body.key === "string" ? body.key.trim() : "";
  const nextKey = body.clearKey === true ? "" : (rawKey || String(prev.key || ""));
  const next = {
    protocol: body.protocol === "anthropic" ? "anthropic" : "openai",
    baseUrl: String(body.baseUrl ?? prev.baseUrl ?? "").trim(),
    model: String(body.model ?? prev.model ?? "").trim(),
    thinking: ["off", "low", "medium", "high"].includes(body.thinking) ? body.thinking : (prev.thinking || "low"),
    connOk: typeof body.connOk === "boolean" ? body.connOk : Boolean(prev.connOk),
    key: nextKey,
  };
  writeLocalConfig(next);
  sendJson(res, 200, { ok: true, hasKey: Boolean(next.key), keyMask: maskKey(next.key) });
}
const ENV_KEY_BY_PROVIDER = {
  "volcengine-pay": "ARK_API_KEY",
  "volcengine-plan": "ARK_API_KEY",
  "openai": "OPENAI_API_KEY",
  "anthropic": "ANTHROPIC_API_KEY",
  "gemini": "GEMINI_API_KEY",
  "qwen": "DASHSCOPE_API_KEY",
  "custom-openai": "CUSTOM_API_KEY",
  "custom-anthropic": "CUSTOM_API_KEY",
};

function getEnvKey(provider) {
  const envName = ENV_KEY_BY_PROVIDER[provider] || "CUSTOM_API_KEY";
  return process.env[envName] || ENV_LOCAL[envName] || "";
}

function isPrivateOrBlockedHost(hostname) {
  const h = hostname.toLowerCase();
  if (h === "0.0.0.0" || h === "metadata.google.internal") return true;
  if (/^10\./.test(h)) return true;
  if (/^192\.168\./.test(h)) return true;
  if (/^169\.254\./.test(h)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(h)) return true;
  return false;
}

function isAllowedVisionEndpoint(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  const h = parsed.hostname.toLowerCase();
  if (isPrivateOrBlockedHost(h)) return false;
  if (parsed.protocol === "http:") {
    return h === "127.0.0.1" || h === "localhost";
  }
  return parsed.protocol === "https:";
}

function isAllowedArkEndpoint(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  const host = parsed.hostname.toLowerCase();
  return (
    host === "ark.cn-beijing.volces.com" ||
    host.endsWith(".volces.com") ||
    host.endsWith(".volcengine.com")
  );
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf-8")));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", () => reject(new Error("READ_ERROR")));
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function handleConfigStatus(res) {
  const keys = {};
  for (const [provider, envName] of Object.entries(ENV_KEY_BY_PROVIDER)) {
    keys[provider] = Boolean(process.env[envName] || ENV_LOCAL[envName]);
  }
  sendJson(res, 200, {
    ok: true,
    proxy: true,
    lan: IS_LAN,
    envKeys: keys,
  });
}

async function handleArkProxy(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, { error: err.message });
  }
  const endpoint = String(body.endpoint || "").trim();
  if (!isAllowedArkEndpoint(endpoint)) {
    return sendJson(res, 400, { error: "仅允许转发至火山方舟 HTTPS 官方域名。" });
  }
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return sendJson(res, 401, { error: "缺少 Authorization Bearer API Key。" });
  }
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify(body.payload || {}),
    });
    const text = await upstream.text();
    res.writeHead(upstream.status, {
      "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
    });
    res.end(text);
  } catch (err) {
    console.error(`[proxy] ark_error type=${err?.name || "Error"}`);
    sendJson(res, 502, { error: "无法连接火山方舟上游接口，请检查网络或接口地址。" });
  }
}

function resolveEndpoint(rawUrl, protocol) {
  const cleaned = String(rawUrl || "").trim().replace(/\/+$/, "");
  if (!cleaned) return "";
  if (protocol === "anthropic") {
    if (/\/messages$/i.test(cleaned)) return cleaned;
    if (/\/v1$/i.test(cleaned)) return `${cleaned}/messages`;
    return `${cleaned}/v1/messages`;
  }
  if (/\/chat\/completions$/i.test(cleaned)) return cleaned;
  return `${cleaned}/chat/completions`;
}

function getEnvKeyForEndpoint(endpoint, provider) {
  try {
    const h = new URL(endpoint).hostname.toLowerCase();
    if (h.includes("volces.com") || h.includes("volcengine.com")) return process.env.ARK_API_KEY || ENV_LOCAL.ARK_API_KEY || "";
    if (h.includes("openai.com")) return process.env.OPENAI_API_KEY || ENV_LOCAL.OPENAI_API_KEY || "";
    if (h.includes("anthropic.com")) return process.env.ANTHROPIC_API_KEY || ENV_LOCAL.ANTHROPIC_API_KEY || "";
    if (h.includes("googleapis.com")) return process.env.GEMINI_API_KEY || ENV_LOCAL.GEMINI_API_KEY || "";
    if (h.includes("dashscope")) return process.env.DASHSCOPE_API_KEY || ENV_LOCAL.DASHSCOPE_API_KEY || "";
  } catch {}
  return getEnvKey(provider) || process.env.CUSTOM_API_KEY || ENV_LOCAL.CUSTOM_API_KEY || process.env.ARK_API_KEY || ENV_LOCAL.ARK_API_KEY || "";
}

async function handleVisionProxy(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, { error: err.message });
  }

  const provider = String(body.provider || "custom-openai").trim();
  const protocol = String(body.protocol || "openai").toLowerCase() === "anthropic" ? "anthropic" : "openai";
  const endpoint = resolveEndpoint(body.endpoint, protocol);

  if (!isAllowedVisionEndpoint(endpoint)) {
    return sendJson(res, 400, {
      error: "接口地址不合法或被安全策略拦截（仅允许公网 HTTPS 地址或本机 localhost/127.0.0.1）。",
    });
  }

  const authHeader = String(req.headers.authorization || "");
  const clientKey = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : String(req.headers["x-api-key"] || "").trim();
  const localKey = String(readLocalConfig().key || "").trim();
  const finalKey = clientKey || localKey || getEnvKeyForEndpoint(endpoint, provider);

  if (!finalKey && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(endpoint)) {
    return sendJson(res, 401, { error: "缺少 API Key。请在页面配置中填写，或写入本机 .env.local。" });
  }

  const headers = { "Content-Type": "application/json" };
  if (protocol === "anthropic") {
    if (finalKey) headers["x-api-key"] = finalKey;
    headers["anthropic-version"] = "2023-06-01";
  } else if (finalKey) {
    headers.Authorization = `Bearer ${finalKey}`;
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(body.payload || {}),
    });
    const upstreamCt = String(upstream.headers.get("content-type") || "");
    if (body.payload?.stream === true && upstream.ok && upstreamCt.includes("event-stream") && upstream.body) {
      res.writeHead(upstream.status, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
        "X-Resolved-Endpoint": endpoint,
      });
      for await (const chunk of upstream.body) {
        res.write(chunk);
      }
      res.end();
      return;
    }
    const text = await upstream.text();
    res.writeHead(upstream.status, {
      "Content-Type": upstreamCt || "application/json; charset=utf-8",
      "X-Resolved-Endpoint": endpoint,
    });
    res.end(text);
  } catch (err) {
    console.error(`[proxy] vision_error provider=${provider} type=${err?.name || "Error"}`);
    sendJson(res, 502, { error: "无法连接多模态上游接口，请检查网络、接入地址或模型名。", resolvedEndpoint: endpoint });
  }
}

function serveStatic(req, res) {
  const parsed = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  const urlPath = parsed.pathname;
  let rel = urlPath === "/" ? "v2.html" : decodeURIComponent(urlPath.replace(/^\/+/, ""));
  const resolved = path.resolve(__dirname, rel);
  if (!resolved.startsWith(__dirname + path.sep) && resolved !== __dirname) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  const baseBlocked = path.basename(resolved);
  if (baseBlocked.startsWith(".env") || baseBlocked.startsWith(".local-config")) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  // 浏览器直接访问 .md 文件时，自动 302 跳转到 Obsidian 风阅读器（带 ?raw=1 或 fetch 拿原文）
  const ext = path.extname(resolved).toLowerCase();
  const isRaw = parsed.searchParams.get("raw") === "1";
  const accept = String(req.headers.accept || "");
  if (ext === ".md" && !isRaw && accept.includes("text/html")) {
    const baseName = path.basename(resolved);
    if (["quick-guide.md", "software-cases.md", "encyclopedia.md", "README.md"].includes(baseName)) {
      res.writeHead(302, { Location: `/reader.html?doc=${encodeURIComponent(baseName)}` });
      res.end();
      return;
    }
  }
  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  if (req.method === "GET" && urlPath === "/api/config-status") {
    handleConfigStatus(res);
    return;
  }
  if (req.method === "GET" && urlPath === "/api/local-config") {
    handleGetLocalConfig(req, res);
    return;
  }
  if (req.method === "POST" && urlPath === "/api/local-config") {
    handleSaveLocalConfig(req, res);
    return;
  }
  if (req.method === "POST" && urlPath === "/api/vision") {
    handleVisionProxy(req, res);
    return;
  }
  if (req.method === "POST" && urlPath === "/api/ark") {
    handleArkProxy(req, res);
    return;
  }
  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }
  res.writeHead(405);
  res.end("Method Not Allowed");
});

server.listen(PORT, HOST, () => {
  console.log(`UI Glossary server running at http://${HOST}:${PORT}/v2.html`);
  console.log(`Proxy ready: GET /api/config-status · POST /api/vision · POST /api/ark (no keys logged)`);
});
