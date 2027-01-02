# Vibe Coding Knowledge Base

跟 AI 一起把软件做上线，聊完就忘。这座库把当时的决定、翻车和换项目还能用的判断留下来。

不是成品备份，也不是教程站。三份已经上过真机或装上电脑的记录，加上按痛点分组的短文。

> [!IMPORTANT]
> 先看和你正在做的东西更像的那一篇旗舰，再按下面的痛点挑一篇专题。
> 数字只写测过的。没单独演练的，文里会直接写「未演练」。

## 旗舰实战

**[流记 · 当一个聊天框真的能改账](projects/flowbook/README.md)**　从“刚才那笔”到故障恢复，10 章跟踪模型提案、真实执行和 Android 发版。

| | [留期](projects/loaf-ledger/README.md) | [DirectorDesk](projects/mira_new/README.md) |
| --- | --- | --- |
| 是什么 | 一台手机上的单店效期账本，里面嵌着助手「小期」 | 桌面上的 3D 导演台：写剧本、摆机位、看分镜、导出图 |
| 技术 | Kotlin、Jetpack Compose。规则在不认识 Android 的核心里 | C++17，CMake + vcpkg，GLFW、ImGui、bgfx |
| 走到哪 | 已发布 **v0.2.58**。真账还在，数据库没有为了好看再升一版 | 大约 **两天**走出可安装的 P0。后面的讨论留在本文，产品源码没跟着改 |
| 记住的变化 | 问今天下架，从日志 **7.97 秒**收到 **1.33 秒**。纯确认本地 **0ms** | 先有接缝，再锁住模块数。四个窗口都像主角，是后来要还的债 |

留期在 2026-12-20 的 OPPO 上，月历和助手是这样变的：

| 月历改前 | 月历改后 | 盘点挤成一行 | 改成逐行清单 |
| --- | --- | --- | --- |
| <img src="assets/loaf-ledger/calendar-before.jpg" width="160" alt="改前月历，日期下只有很小的圆点" /> | <img src="assets/loaf-ledger/calendar-after.jpg" width="160" alt="改后月历，浅底色块和胶囊图例" /> | <img src="assets/loaf-ledger/chat-crammed-mid.jpg" width="160" alt="十一种面包挤在同一行，两款巧克力味面包进了零食" /> | <img src="assets/loaf-ledger/chat-structured-after.jpg" width="160" alt="优化后的两天计划：有序步骤和暖杏提示条" /> |

在架首页见 [留期长文](projects/loaf-ledger/README.md)。DirectorDesk 没有配产品截图，过程原档仍在 [mira_new](projects/mira_new/README.md)。

## 配套桌面工具：Vibe Coding UI 词典

改界面时最常卡住的一步不是写代码，而是**叫不出控件名字**。这座库附带一个零依赖的独立桌面工具 **[Vibe Coding UI 词典](tools/ui-glossary/README.md)**，把 163 个跨端 UI 专业名词、真实软件解剖和截图标注 AI 识图打包在一起（[下载 Release v1.1.0](https://github.com/wisdom-km/vibe-coding-knowledge-base/releases/tag/ui-glossary-v1.1.0)）。

| 能力 | 说明 |
| --- | --- |
| 跨端平台 | **Windows**（`Vibe Coding UI 词典.vbs` + 桌面快捷方式）与 **macOS**（`Vibe Coding UI 词典.command` + 一键生成 `.app` 桌面应用） |
| 词典与案例 | **163 词**（61 精简高频 / 163 百科全书）、9 大分类、**654 条**真实软件案例、**30 类**主流软件解剖、**30 个**活组件 + **72 组** Do/Don't |
| 截图标注识图 | 红箭头 / 红框 / ①②③ 标点、自动适应窗口、4 档思考深度、SSE 流式 Markdown 与可放大编辑的微调 Prompt；OpenAI / Anthropic 兼容协议本机持久化 |
| 离线阅读 | 内置 Obsidian 风阅读器（`reader.html`），无 Node.js 时也能直接离线打开 `v2.html` 查阅 |

| 名词词典与全屏定位 SVG | 屏幕骨架交互图与软件解剖 | 截图标注 + 多模态 AI 识图 |
| --- | --- | --- |
| <img src="assets/ui-glossary/workbench-dict.png" width="280" alt="Vibe Coding UI 词典主界面" /> | <img src="assets/ui-glossary/workbench-anatomy.png" width="280" alt="屏幕骨架交互图与软件解剖" /> | <img src="assets/ui-glossary/workbench-ai-studio.png" width="280" alt="截图标注与多模态 AI 识图工作台" /> |

> [!NOTE]
> Windows 桌面启动、本机持久化与 AI 识图已在真机完成实测；macOS 启动脚本与 `.app` 打包脚本已通过静态校验，**未在真机 macOS 上演练**。

## 按问题查

不必从 01 读到 21。对着现在的痛点进。

### 一、与 AI 协作不失控

记忆、边界和节奏。故事来自 DirectorDesk。

| 篇 | 一句痛点 |
| --- | --- |
| [01 · 聊天为什么靠不住](lessons/01-聊天为什么靠不住.md) | 对话一关，昨天定的架构就没了 |
| [02 · 接缝和空房间](lessons/02-接缝和空房间.md) | 文件夹变多，不代表以后加得上、删得掉 |
| [03 · 先做完，再谈专业](lessons/03-先做完再谈专业.md) | 主路径还没走通，就按别人的模块图重写 |
| [04 · 别人给的建议先放进地图](lessons/04-别人给的建议先放进地图.md) | 专家说完，下一场谁也不记得答应过什么 |

### 二、界面与产品闭环

信息架构、兜底和真机。05、06 来自导演台，07、11 来自留期。

| 篇 | 一句痛点 |
| --- | --- |
| [05 · IA 到底管什么](lessons/05-IA到底管什么.md) | 功能都在，打开却说不清现在在干什么 |
| [06 · 骨架锁死之后怎么改](lessons/06-骨架锁死之后怎么改.md) | 一句「更专业一点」，AI 把每个窗口都做成主角 |
| [07 · 自动推断必须配手动兜底](lessons/07-自动推断必须配手动兜底.md) | 自动分错了，屏幕上没有地方改这一条 |
| [11 · 按 100 条规模与真机物理现实设计](lessons/11-按100条规模与真机物理现实设计.md) | 用 3 条样例调的间距，上了真货就刷满屏 |
| [13 · 原生端的八个理所当然坑](lessons/13-原生端的八个理所当然坑.md) | 气泡文字全不可复制、连点丢更新、旋转断恢复、跨年查空卡片 |

### 三、真实数据与架构演进

| 篇 | 一句痛点 |
| --- | --- |
| [08 · 单一事实源优先于双端对齐](lessons/08-单一事实源优先于双端对齐.md) | 界面一套口径，提示词再讲一套，两边都会漂 |
| [09 · 有真实数据后的零迁移演进与迁移包](lessons/09-有真实数据后的零迁移演进与迁移包.md) | 升了存储版本，用户装回旧包就打不开 |
| [12 · 本地数据不丢的五道防线](lessons/12-本地数据不丢的五道防线.md) | 假原子覆盖、导库缺锁、恢复串旧图、损坏两次就变砖 |

### 四、应用内嵌 AI 与平台避坑

| 篇 | 一句痛点 |
| --- | --- |
| [10 · 应用内嵌 AI 助手的 Harness 原则](lessons/10-应用内嵌AI助手的Harness原则.md) | 回一声「好」也要等模型想完，正文还可能被想空 |
| [Android、Compose 与国产 ROM](tools/android-compose-rom.md) | 安全区垫了两次，滚到底把键盘顶掉，半粗在真机上看不见 |
| [Vibe Coding UI 词典](tools/ui-glossary/README.md) | 163 词跨端工作台 + 截图标注 AI 识图，界面控件叫不出名字时一查/一圈就出微调 Prompt |

目录说明在 [lessons/README.md](lessons/README.md)。

## 从对话到真实业务操作

| 专题 | 带着什么问题读 |
|---|---|
| [14 · AI 负责理解，代码负责执行](lessons/14-AI负责理解，代码负责执行.md) | 每换一种说法就加规则怎么办 |
| [15 · 当用户说“刚才那笔”](lessons/15-当用户说“刚才那笔”.md) | 连续追问中如何避免改错对象 |
| [16 · 同一件事为什么被做了两次](lessons/16-同一件事为什么被做了两次.md) | 重发、同价新事件和撤销怎么区分 |
| [17 · 模拟测试全绿，真实模型为什么仍然失败](lessons/17-模拟测试全绿，真实模型为什么仍然失败.md) | 怎样识别测到的是模型还是自己的脚本 |
| [18 · AI 慢，到底慢在哪里](lessons/18-AI慢，到底慢在哪里.md) | 没有响应头时能不能判断模型慢 |
| [19 · 备份能打开，数据也可能已经坏了](lessons/19-备份能打开，数据也可能已经坏了.md) | 怎样证明中断后可以继续用 |
| [20 · 为了通过测试，我们差点做错了产品](lessons/20-为了通过测试，我们差点做错了产品.md) | 旧验收和新决策相撞怎么办 |
| [21 · 编译成功的包，里面可能还是旧代码](lessons/21-编译成功的包，里面可能还是旧代码.md) | 如何从提交一直核到用户下载的文件 |

## 拿来即用的 Prompt

真正用过、能直接复制的短指令在 [prompts](prompts/README.md)。

- 跨很多场对话：先读仓库地图
- 写第一行代码前：问一遍产品闭环和防漏
- 给软件加一个对着用户说话的对话框：先评审流程，再接模型
- 刚咨询完：只改点名的文档，先别重构
- 改界面：点名槽位，别说「专业一点」

## 怎么用这座库

三分钟就够。先打开上面三个项目里最接近的那篇，看开头的结论和对照表。再按痛点打开一篇专题，做完文末三件事。若要动手，复制对应的 Prompt，方括号换成你的项目。

给 AI 当长期记忆时，新开对话只让它读相关 lesson 的路径。不要把整段聊天记录贴回去。

阶段该记什么、空白表，在 [docs](docs/00-philosophy.md)。投稿见 [CONTRIBUTING.md](CONTRIBUTING.md)。

产品仓库：[流记](https://github.com/wisdom-km/FlowBook)，[留期](https://github.com/wisdom-km/loaf-ledger)，[mira_new](https://github.com/wisdom-km/mira_new)。

导演台那张能缩放的图在 [GitHub Pages](https://wisdom-km.github.io/mira_new/)。

## License

MIT。欢迎 fork，改成自己的记法。
