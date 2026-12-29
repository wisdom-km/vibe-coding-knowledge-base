<p align="center">
  <img src="app-icon.svg" alt="Vibe Coding UI 词典" width="76" height="76">
</p>

<h1 align="center">Vibe Coding UI 词典</h1>

<p align="center">
  以 <strong>Android Material Design 3 / Jetpack Compose</strong> 为主，对照 <strong>Apple iOS / macOS HIG</strong> 与中文俗称，同时覆盖 <strong>Web (W3C ARIA / SaaS / Shadcn)</strong> 与 <strong>Desktop (macOS / Windows Fluent 2)</strong> 的交互式专业名词工作台与 AI 截图标注识图工具。
</p>

<p align="center">
  <a href="https://github.com/wisdom-km/vibe-coding-knowledge-base/releases/tag/ui-glossary-v1.1.0">下载 Release v1.1.0（Windows & macOS）</a>
</p>

## 界面预览

| 名词词典与全屏定位 SVG | 屏幕骨架交互图与软件解剖 | 截图标注 + 多模态 AI 识图 |
| --- | --- | --- |
| <img src="../../assets/ui-glossary/workbench-dict.png" width="280" alt="名词词典主界面" /> | <img src="../../assets/ui-glossary/workbench-anatomy.png" width="280" alt="屏幕骨架交互图与软件解剖" /> | <img src="../../assets/ui-glossary/workbench-ai-studio.png" width="280" alt="截图标注与多模态 AI 识图工作台" /> |

## 快速开始（桌面独立应用）

> 建议安装 **Node.js 20+** 以解锁本机零跨域 AI 标注识图与配置持久化（零 npm 依赖，无需 `npm install`）。未安装 Node.js 时会自动降级为浏览器离线查阅模式。

### Windows
1. **启动应用**：双击 **[Vibe Coding UI 词典.vbs](Vibe%20Coding%20UI%20词典.vbs)**（无黑框启动独立窗口，关闭窗口自动回收后台服务，端口 `4173–4185` 自动探测避让）。
2. **创建桌面快捷方式**：双击 **[创建桌面快捷方式.bat](创建桌面快捷方式.bat)**（自动挂载定制 `app-icon.ico` 图标）。

### macOS
1. **首次放行脚本权限**（从 GitHub 下载解压后在终端执行一次）：
   ```bash
   chmod +x *.command && xattr -dr com.apple.quarantine .
   ```
2. **启动应用**：双击 **`Vibe Coding UI 词典.command`**（自动寻找 Homebrew / Volta / nvm 下的 Node.js，优先以 Chrome / Edge / Brave 独立窗口启动；仅装 Safari 时自动回退默认浏览器）。
3. **生成带图标的桌面 `.app`**：双击 **`创建macOS桌面应用.command`**，会在桌面生成 `Vibe Coding UI 词典.app`（自动用内置 `sips` + `iconutil` 生成 Retina `AppIcon.icns`）。

> [!NOTE]
> Windows 桌面版与 AI 识图已在真机完成实测；macOS 启动脚本与 `.app` 打包脚本已通过语法与静态检查，**未在真机 macOS 上演练**。

## 核心功能一览

- **163 词跨端词典**（`61` 精简高频 + `163` 百科全书）：覆盖 **9 大分类**、**654 条真实软件案例**、**46 张全屏定位 + 117 张局部特写 SVG**。
- **30 个活组件 + 72 组 Do/Don't**：切换变体、拖动滑块实时联动微调 Prompt；一键加入 **改动打包篮** 合并生成结构化编码指令。
- **30 类主流软件解剖**：手机端 12 类 / Web 端 10 类 / 桌面端 8 类，共 **249 处**部位→术语映射。
- **强力搜索与反查**：支持多词空格 `AND`、口语痛点同义词（如 `键盘挡住` / `白边断层` / `圆角统一` / `小红点角标`）、按屏幕位置筛选与 `⌘K` / `Ctrl+K` 全局命令面板。
- **截图标注 + 多模态 AI 识图**：
  - 支持点击上传、拖拽、`Ctrl/⌘+V` 粘贴截图，自动适应窗口免滚轮（可一键切换「铺满宽度 / 适应窗口」）。
  - Canvas 画板支持 **红箭头 / 红框 / ①②③ 编号标点**、撤销、清空、导出标注图。
  - **极简 API 配置**（右上角独立弹窗）：兼容 **OpenAI 兼容** 与 **Anthropic 兼容** 协议，粘贴 Base URL + 模型 ID + API Key 自动补全请求路径、支持「测试连通」，并持久化保存在本机 `.local-config.json`（仅回环地址可读写，不入 Git、不回传明文 Key）。
  - **4 档思考深度**：`关闭（极速）` / `低思考（推荐）` / `中思考` / `高思考`，支持 SSE 流式输出、可折叠思考过程、Markdown 富文本排版与可点击词条徽章。
  - **微调 Prompt 全览与编辑**：代码块自动换行免横滑，点击 **「放大编辑」** 可在独立大弹窗中自由删改、恢复原版、同步回识别结果并一键复制。
- **Obsidian 风文档阅读器**：[reader.html](reader.html) 内置大纲目录、表格筛选、字号缩放、源码切换与深浅色主题，离线也可完整阅读 4 份手册。

## 文件清单

| 文件 | 用途 |
| --- | --- |
| [Vibe Coding UI 词典.vbs](Vibe%20Coding%20UI%20词典.vbs) | Windows 入口：无黑框启动独立桌面应用 |
| [创建桌面快捷方式.bat](创建桌面快捷方式.bat) | Windows 一键生成带图标桌面快捷方式 |
| [Vibe Coding UI 词典.command](Vibe%20Coding%20UI%20词典.command) | macOS 入口：自动探测 Node.js 并启动独立窗口 |
| [创建macOS桌面应用.command](创建macOS桌面应用.command) | macOS 一键生成带 Retina 图标的 `.app` 桌面应用 |
| [v2.html](v2.html) | 主工作台（已内联离线兜底数据，支持 `?tab=` / `?platform=` / `?term=` / `?open=` 直达） |
| [index.html](index.html) | 原版 V1 单页手册（完整保留） |
| [reader.html](reader.html) | Obsidian 风文档阅读器（已内联 4 份 Markdown） |
| [overview.html](overview.html) | 一页总览图 |
| [quick-guide.md](quick-guide.md) | 精简实战版（61 高频词 + 22 条口语表 + 4 槽位公式） |
| [software-cases.md](software-cases.md) | 主流软件 UI 解剖案例库（30 类软件 · 249 处映射） |
| [encyclopedia.md](encyclopedia.md) | 百科全书大全版（163 词 + 654 条真实案例） |
| [data.js](data.js) / [examples.js](examples.js) / [gallery.js](gallery.js) | 词条、案例与软件解剖数据源 |
| [previews.js](previews.js) / [demos.js](demos.js) | SVG 示意图与活组件演示 |
| [search.js](search.js) / [annotator.js](annotator.js) | 搜索引擎与截图标注画板 |
| [serve.mjs](serve.mjs) | 零依赖本地静态服务 + 多模态代理（支持 `--lan` 局域网访问） |
| [sync.mjs](sync.mjs) | 修改任意 `.js` 或 `.md` 后运行 `node sync.mjs` 重新内联同步 |
| [app-icon.svg](app-icon.svg) / [app-icon.png](app-icon.png) / [app-icon.ico](app-icon.ico) | 应用矢量与多分辨率图标 |
| [.env.local.example](.env.local.example) | 可选的本机环境变量 Key 模板（复制为 `.env.local`，不提交） |

## 隐私与安全

- API Key 仅保存在你的本机浏览器或 `.local-config.json` / `.env.local` 中（两者均已在 `.gitignore` 忽略，且静态服务返回 `403` 拦截）。
- 本地代理 `GET /api/local-config` 与 `POST /api/local-config` 仅允许本机回环地址（`127.0.0.1` / `::1`）访问，读取接口仅返回脱敏掩码（如 `sk-••••xxxx`）。
- 导出 Release 包仅含程序与离线文档，不包含任何本机配置或浏览器缓存。

## 开发同步

修改任意 `.js` 模块或 Markdown 文档后，在本目录执行：

```bash
node sync.mjs
```
