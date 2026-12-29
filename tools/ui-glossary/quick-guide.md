# 跨端 UI 精简实战版（高频微调速查）

> 自动同步自 [data.js](data.js) 与 [examples.js](examples.js)（v1.0.0，更新于 2026-12-29）。
> 当前收录高频核心词 **61** 个、口语→术语转换 **22** 条、全库真实软件案例 **654** 条。完整 163 词见 [encyclopedia.md](encyclopedia.md)，30 类软件解剖见 [software-cases.md](software-cases.md)，交互式 SVG 版见 [index.html](index.html)。

## 一、万能 4 槽位微调公式

跟 AI 改 UI 时，不要说「再高级一点 / 像苹果一点」，直接填这 4 个槽位：

```text
【位置/端】Android / iOS / Web / Desktop 的哪一页
【专业名词】准确点名组件（例如 Navigation Bar、Segmented Button、Modal Bottom Sheet）
【具体动作】改什么属性（尺寸/间距/圆角/颜色/位置/显隐/层级）
【边界约束】不要动什么（不要改业务逻辑、不要增加阴影、保留现有点击热区 ≥48dp）
```

## 二、口语 → 专业名词 → 可复制 Prompt

| 适用端 | 你可能会这么说（口语） | 对应专业名词 | 可直接复制的 Vibe Coding Prompt |
| --- | --- | --- | --- |
| mobile | 上面那个白条和下面页面颜色断开，好丑 | **Top App Bar · Edge-to-Edge · Status Bar** | 开启 Edge-to-Edge 沉浸式，把 Status Bar 设为透明配深色图标，并将 Top App Bar 背景色改为与页面底色一致、去掉底部分割线。 |
| mobile | 最底下那条导航栏被拉得特别高/胖 | **Bottom Navigation Bar · WindowInsets · navigationBarsPadding** | 检查 Bottom Navigation Bar 高度，将导航项内容高度收紧至 56dp，仅在下方补充 windowInsetsBottomHeight(WindowInsets.navigationBars) 铺底色，不要拉伸图标本身。 |
| mobile | 底部弹上来的抽屉最下面多出一条空白 | **ModalBottomSheet · Double Insets Consumption** | 把 ModalBottomSheet 的 contentWindowInsets 设为 WindowInsets(0, 0, 0, 0)，再给内容列单独加一次 navigationBarsPadding()，消除底部双留白。 |
| mobile | 键盘弹起来输入框跳两次，或者滚到底把键盘又关了 | **IME Inset · collectIsDraggedAsState()** | 让 Scaffold 与内层只消费一次 imePadding()；判断用户是否翻列表时改用 collectIsDraggedAsState()，不要用 isScrollInProgress 误收键盘。 |
| mobile | 加粗了怎么手机上还是看不出区别？ | **FontWeight.Bold (700) vs SemiBold (600)** | 国产安卓中文字体下 SemiBold(600) 与 Regular(400) 几乎无差；把需要强调的标题和行内粗体统一改成 FontWeight.Bold(700)。 |
| mobile | 日期格子下的小点太小，扫一眼根本分不清 | **Tinted Wash · Event Dot · Pill Legend** | 把孤立 6dp Event Dot 升级为「浅底色块（Tinted Wash）+ 同色 Bold 数字 + 高饱和圆点」三层语义区分，并将底部图例改成同色胶囊（Pill Legend）。 |
| mobile | 中间那几个椭圆形筛选按钮和上面切视图的太挤了 | **Segmented Control · Filter Chips · Gap** | 把 Segmented Control 高度压到 36dp，与下方 Filter Chips 之间保持 8–12dp 垂直间距，芯片改为单行横向滚动且间距 8dp。 |
| mobile | 「+ / -」按钮太大太胖，但又怕缩小了点不中 | **Stepper · Touch Target (44dp) 解耦** | 把 Stepper 视觉胶囊收紧至 30dp 高，但保持外层 clickable 热区至少 heightIn(min = 44.dp)，数字开启 tabular-nums 等宽。 |
| mobile | 我切到别的页面看个名字，回来打了一半的字没了 | **State Hoisting · Draft Persistence** | 将输入框草稿从局部 remember 提升到 ViewModel 的 StateFlow（Draft Persistence），仅在真正发送或主动清空时才清除。 |
| mobile | 系统字体调大后按钮/日历格子把字切掉一半 | **Dynamic Type · heightIn(min = ...)** | 把所有含文字容器的固定 height() 改为 heightIn(min = ...)，适配大字号缩放不裁切。 |
| mobile | 商品名字太长，把右边的「下架」按钮挤没了 | **weight(1f) · TextOverflow.Ellipsis** | 给标题 Text 加上 Modifier.weight(1f)、maxLines = 1、overflow = TextOverflow.Ellipsis，保证右侧徽章与按钮始终完整可见。 |
| mobile | 滑到最底下，最后一条商品被右下角拍照按钮挡住了 | **FAB · Scroll Content Padding** | 给列表补充 contentPadding = PaddingValues(bottom = 88.dp)，让滚动到底时最后一条完整露在 Floating Action Button 上方。 |
| mobile / web / desktop | 删除/清空没提示，一点直接没了太吓人 | **AlertDialog / Undo Snackbar · Action Copy** | 高危操作改用 AlertDialog，主按钮写成具体动词（如「确认删除」）配危险色；软删除优先用 4 秒带「撤销」的 Snackbar。 |
| mobile / web / desktop | 数字一变化，旁边按钮或表格列就左右晃动 | **Tabular Numerals (tnum)** | 为价格、数量、日期、倒计时等数字开启等宽数字（font-variant-numeric: tabular-nums / fontFeatureSettings = 'tnum' / .monospacedDigit()）。 |
| mobile / web / desktop | 没数据的时候白花花一片，不知道坏没坏 | **Empty State · ContentUnavailableView** | 添加居中的 Empty State：弱对比图标 + 一句人话原因 + 1 个引导动作按钮（如「重置筛选」或「新增一条」）。 |
| mobile / web / desktop | 页面太花，每个按钮都抢着让我点 | **Button Hierarchy · Visual Hierarchy · Whitespace** | 每屏仅保留 1 个实心 Primary 主按钮，其余降级为 Outlined / Tonal / Ghost 文字按钮，并按亲密性原则拉大分组留白。 |
| web | 网页表格往右滑就看不清是哪一条记录了 | **Data Table · Sticky Header · Frozen Column** | 给表头加 position: sticky top-0，给首列加 sticky left-0、操作列加 sticky right-0，并补不透明背景防止透字。 |
| web | 网页弹窗一打开，后面的导航栏还在上面切着 | **Stacking Context · Z-Index Tokens** | 统一收敛 z-index 层级 Token（sticky:20 / drawer:40 / modal:50 / toast:60），确保 Modal Scrim 盖住导航栏且 Toast 浮于最顶层。 |
| web / desktop | 左边的栏太宽，占了半个屏幕看内容好难受 | **Collapsible Sidebar · Resize Sash** | 将左侧 Sidebar 改为可折叠（附折叠图标按钮）并添加可拖拽 Resize Sash（限制 200–360px），记住用户宽度偏好。 |
| web / desktop | 点列表一行要跳走好麻烦，回来还丢了刚才滚动位置 | **Slide-over Drawer / Inspector Panel** | 点击列表行改为从右侧滑出 Slide-over Drawer（或更新右侧 Inspector Panel），保留主列表上下文与滚动位置。 |
| desktop | 桌面软件四个窗口并排一样大，不知道先看哪 | **Main Stage · Inspector Panel · Activity Bar** | 锁定主舞台（Main Stage）为唯一中心，工具切换收进最左侧 Activity Bar，选中项属性统一放入可折叠右侧 Inspector Panel。 |
| desktop | 标题栏放了自定义按钮后，窗口拖不动了 | **Title Bar · Drag Region (no-drag)** | 将自定义 Title Bar 中所有可点击按钮与输入框标为 no-drag，空白区保留为 Drag Region 以恢复窗口拖动与双击最大化。 |

## 三、高频核心名词速查表（按 9 大类）

### 📐 屏幕骨架（9）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **状态栏**（顶上时间电量条） | Status Bar (SystemBars.statusBars) | Status Bar | **Android · 微信**：聊天页：浅色页面配深色时间、信号和电量图标<br>**Android · 抖音**：全屏视频页：状态栏透明，图标改成白色压在视频上<br>**iOS · Apple 地图**：地图一直铺到状态栏下面，状态栏只剩图标 | 开启 Edge-to-Edge，把 Status Bar 设为透明背景配深色图标（SystemBarStyle.light），让页面底色自然铺到屏幕最顶端。 |
| **边到边沉浸式**（全面屏铺满 / 无白条断层） | enableEdgeToEdge() | Ignore Safe Area (background only) | **Android · Google 相册**：照片网格从状态栏一直滚到手势条下方<br>**Android · Google 地图**：地图底图铺满整屏，搜索框悬浮在上面<br>**iOS · Apple 天气**：渐变天空背景铺满整屏，没有任何系统色带 | 启用 Edge-to-Edge 沉浸式渲染：背景铺满 Status Bar 与 Navigation Bar 后方，正文内容通过 WindowInsets 自动避让安全区。 |
| **安全区 / 窗口插入区**（避让区域 / 防遮挡边距） | WindowInsets (safeDrawing / systemBars) | Safe Area (safeAreaInset) | **Android · Gmail**：收件箱列表底部留出手势条高度，最后一封邮件不被挡<br>**Android · Google 设置**：Android 15 起强制边到边，顶栏自动让出状态栏高度<br>**iOS · Apple 相机**：快门和模式切换都避开了底部横杠 | Scaffold 已消费 safeDrawing 后，内层使用 .padding(padding).consumeWindowInsets(padding)，避免顶栏或底栏出现双重留白。 |
| **软键盘插入区**（输入法顶起区域） | WindowInsets.ime / imePadding() | Keyboard Safe Area | **Android · 微信**：聊天页：点输入框后，输入栏跟着键盘一起平滑上移<br>**Android · 豆包**：输入框贴在键盘上沿，最后一条回答同步上推<br>**iOS · iMessage**：对话列表随键盘弹起上推，向下拖动可交互收起键盘 | 确保只有聊天输入框所在层调用一次 .imePadding()；键盘弹出时监听 imeBottom 像素变化把列表锚点滚进视野。 |
| **系统手势指示条**（小白条 / 底部黑杠） | Navigation Bar (SystemBars.navigationBars) | Home Indicator | **Android · 小米 HyperOS**：全面屏手势模式下屏幕底部的细横条<br>**Android · Google 相册**：看大图时横条变成半透明，不挡照片<br>**iOS · iPhone 主屏**：底部横条：上滑回桌面，左右滑切换 App | Bottom Navigation Bar 下方显式加上 windowInsetsBottomHeight(WindowInsets.navigationBars)，底色连贯铺满，不拉高导航项本身。 |
| **主内容区 / 主舞台**（中间核心区） | Scaffold content slot | Primary View / Detail Column | **Android · 淘宝**：首页中间的商品瀑布流<br>**iOS · Apple 日历**：中间的日、周、月视图区域<br>**Web · Gmail 网页版**：中间的邮件列表或邮件正文 | 突出 Main Content 为唯一视觉主角，固定 Top/Bottom Bar 后让中间主区域独立纵向滚动（weight(1f)）。 |
| **窗口标题栏**（最上面拖动条 / 红黄绿条） | —（全屏应用无窗口栏） | —（移动端无窗口栏） | **macOS · Finder**：顶部带红黄绿三个按钮和当前文件夹名的那一条<br>**macOS · Safari**：标题栏和标签栏合并成一条（紧凑布局）<br>**Windows · 文件资源管理器**：顶部的标签页和最小化、最大化、关闭按钮 | 将标题栏设为一体化合并风格（Unified Title Bar），把窗口控制按钮与搜索框/主标题排在同一高度，节省纵向空间。 |
| **分栏视图 / 可拖分割栏**（左右双栏 / 三栏布局） | ListDetailPaneScaffold (大屏/折叠屏) | NavigationSplitView | **macOS · Apple 邮件**：左邮箱列表、中邮件列表、右正文，三栏之间可拖<br>**Windows · Outlook**：文件夹、邮件列表和阅读窗格三栏<br>**Windows · VS Code**：编辑器左右分屏，拖中间分割线改宽度 | 使用两栏 Split Pane（左侧列表 280px 固定最小宽，右侧详情 flex:1），中间加 1px 可拖拽 Resize Sash 并保存上次宽度。 |
| **吸顶分组标题**（滑上去卡在顶部的标题） | LazyColumn stickyHeader | LazyVStack pinnedViews: [.sectionHeaders] | **Android · 系统通讯录**：按 A、B、C 字母分组，滚动时字母标题吸在顶部<br>**iOS · Apple 相册**：「图库」按年、月、日分组，组标题吸顶<br>**Web · GitHub**：Pull Request 文件列表里，文件名标题吸在顶部 | 在 LazyColumn 中给每个分组标题使用 stickyHeader，加上不透明背景色防止下方文字透出来重叠。 |

### 🧭 导航切换（8）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **顶部应用栏 / 顶栏**（上面那个标题条） | TopAppBar / CenterAlignedTopAppBar | Navigation Bar | **Android · Google Keep**：顶部搜索栏 + 右侧头像<br>**Android · Gmail**：顶部「在邮件中搜索」栏，左侧汉堡菜单<br>**iOS · Apple 设置二级页**：居中小标题 + 左侧「‹ 设置」返回 | 使用 CenterAlignedTopAppBar，背景色与页面底色一致并去掉底部分割线；标题居中，右侧放一个高度 36dp 的胶囊操作按钮。 |
| **底部导航栏**（底栏 / Dock / 底部 Tab） | NavigationBar / NavigationBarItem | Tab Bar | **Android · 微信**：底部四个入口：微信、通讯录、发现、我<br>**Android · 支付宝**：首页、理财、视频、消息、我的<br>**iOS · App Store**：Today、游戏、App、Arcade、搜索 | 底栏使用 3 个 Navigation Item，高度收紧到 56dp，图标 24dp、文字 11sp；底色略深于页面底色形成层级，选中前后保持同一图标轮廓。 |
| **侧边栏（可折叠）**（左边目录栏） | PermanentNavigationDrawer（大屏） | Sidebar (NavigationSplitView) | **Web · ChatGPT 网页版**：左侧历史对话列表，可整栏收起<br>**Web · Notion**：左侧页面树，可收起<br>**macOS · Finder**：左侧个人收藏、iCloud、位置 | 左侧 Sidebar 固定宽 240px，支持点击左上角切换按钮折叠到 0px 或 60px 图标态，并记住折叠状态。 |
| **分段控制器**（胶囊二选一 / 明细\|日历滑块） | SingleChoiceSegmentedButtonRow | Segmented Control (Picker .segmented) | **iOS · Apple 日历**：顶部「日 / 周 / 月 / 年」切换<br>**iOS · App Store 排行**：「付费 / 免费」切换<br>**iOS · Apple 股市**：图表上方「1天 / 1周 / 1月 / 1年」时间范围切换 | 把「明细 \| 日历」做成高度 36dp 的胶囊 Segmented Control，外框柔和浅底，选中项实色填充配高对比白字。 |
| **选项卡 / 标签栏**（带下划线的切换栏） | TabRow / ScrollableTabRow | Segmented / Underline Tab Bar | **Android · Google Play**：顶部「为你推荐 / 排行榜 / 儿童」<br>**iOS · 淘宝**：「推荐 / 关注」顶部标签<br>**Web · GitHub 仓库页**：Code / Issues / Pull requests / Actions | 使用下划线式 Tabs，限制同组标签在 5 个以内，选中态加粗并用 2px 主题色底线标识。 |
| **吸顶导航栏**（网页顶栏） | Pinned TopAppBar | Pinned Navigation Bar | **Web · GitHub**：滚动时顶部黑色导航条一直在<br>**Web · Stripe 文档**：顶部产品导航 + 搜索框吸顶<br>**Web · Apple 官网**：顶部灰色全局导航，滚动时变半透明 | 网页顶部加 56px 高 Sticky Navbar，半透明背景配 backdrop-blur 与 1px 底边线，滚下去时仍能一键回首页或搜索。 |
| **面包屑导航**（层级路径条（首页 / 订单 / 详情）） | —（移动端改用返回箭头） | — | **Web · GitHub**：文件页顶部：仓库 / src / components / Button.tsx<br>**Web · Notion**：顶部：工作区 / 项目 / 当前页面<br>**macOS · Finder**：开启「显示路径栏」后窗口底部的路径 | 在页面主标题上方加一条 13px 弱对比 Breadcrumb（如 `工作台 / 账单管理 / 详情`），最后一级不可点击并加粗。 |
| **返回按钮 / 返回栈**（左上角小箭头 ‹） | Navigation Icon (AutoMirrored.ArrowBack) | Back Chevron (< Title) | **iOS · Apple 设置**：二级页左上角「‹ 设置」，带上一页标题<br>**Android · Google 设置**：详情页左上角 ← 箭头<br>**Web · Chrome**：地址栏左侧的后退按钮 | 在二级页 Top App Bar 左侧放 44dp 热区的返回 ‹ 图标，支持在设置里开关显示，同时保留系统侧滑返回。 |

### 🗂️ 容器弹窗（9）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **卡片**（白框圆角块） | Card / ElevatedCard / OutlinedCard | Grouped Card / Inset Grouped Row | **iOS · Apple 设置**：白底圆角分组卡（Inset Grouped）<br>**Android · Google 新闻**：每条新闻一张卡片<br>**Web · GitHub 个人主页**：置顶仓库卡片 | 使用 Outlined Card（纯白底、16dp 圆角、0.5–1dp 浅灰描边、无重阴影），内部 padding 设为 12–16dp。 |
| **底部抽屉 / 半屏弹窗**（从下面弹上来的面板） | ModalBottomSheet / BottomSheetScaffold | Sheet (presentationDetents) | **Android · 抖音**：点评论图标后从下往上拉出的评论区<br>**Android · Google 地图**：点地点后弹出的地点详情卡<br>**iOS · Apple 地图**：半屏搜索面板，可拖到全屏 | 使用 ModalBottomSheet，顶角 24dp 圆角，contentWindowInsets 设为 0 并由内容区自己加 navigationBarsPadding，顶部保留小拖动手柄（Drag Handle）。 |
| **遮罩层 / 蒙层**（弹窗后面的半透明黑底） | Modal Scrim (alpha ~0.32f) | Dimming View | **Android · Gmail**：拉出侧边抽屉时，右侧邮件列表变暗<br>**iOS · 系统提醒弹窗**：弹窗背后整屏变暗<br>**Web · Stripe 控制台**：打开弹窗时背景变暗、不可点 | 弹窗打开时在底层铺满全屏 Scrim（rgba(0,0,0,0.32)），覆盖状态栏和导航栏不留亮边，点击 Scrim 自动关闭。 |
| **模态对话框 / 居中弹窗**（屏幕中间跳出来的确认框） | AlertDialog / BasicAlertDialog | Alert / Modal Sheet | **Android · Google 相册**：「移到回收站？」确认框<br>**iOS · Apple 照片**：「删除此照片？」系统警告框<br>**Web · GitHub**：删除仓库时要求输入仓库名的确认框 | 破坏性操作使用 AlertDialog，主按钮标明具体动作（如「删除」而非「确定」）并用危险红字，次按钮「取消」放左侧。 |
| **右侧滑出抽屉**（侧边详情弹窗） | End Drawer | Inspector Sheet | **Web · Linear**：点议题后从右侧滑出详情<br>**Web · Shopify 后台**：订单快速查看侧抽屉<br>**Web · Jira**：议题详情侧面板 | 点击表格行时从右侧滑出 420px 宽 Slide-over Drawer，保留左侧列表上下文与滚动位置。 |
| **属性检查器面板**（右边那一列属性设置） | Supporting Pane（大屏） | Inspector (iPadOS .inspector) | **Web · Figma**：右侧「设计 / 原型」属性面板<br>**macOS · Xcode**：右侧属性检查器<br>**macOS · Keynote**：右侧「格式」面板 | 在右侧放置 280px 可折叠 Inspector Panel，只展示当前选中项的可编辑属性，支持开关隐藏。 |
| **浮层气泡 / 弹出面板**（点按钮旁边冒出来的小框） | DropdownMenu / Popup | Popover | **Web · Figma**：点颜色方块弹出的拾色器<br>**Web · GitHub**：鼠标悬停用户名时的资料卡<br>**Windows · Windows 11**：点任务栏音量图标弹出的快速设置 | 用锚定在按钮下方的 Popover（8–12px 圆角、柔和阴影、点击外部自动关闭）代替居中 Modal。 |
| **悬停提示 / 工具提示**（鼠标放上去出的小黑字） | PlainTooltip / RichTooltip / TooltipBox | Help Tag (macOS) | **Windows · VS Code**：悬停左侧图标显示「搜索 (Ctrl+Shift+F)」<br>**Web · Google 文档**：悬停工具栏按钮显示名称和快捷键<br>**macOS · Finder**：悬停工具栏按钮显示说明 | 为所有没有文字标签的 IconButton 添加 Tooltip，写清功能名与快捷键。 |
| **下拉菜单 / 右键菜单**（点三个点出来的菜单） | DropdownMenu / ExposedDropdownMenuBox | Menu / ContextMenu | **Web · GitHub**：点「Code」绿色按钮弹出克隆方式菜单<br>**Windows · 文件资源管理器**：右键菜单：打开、复制、重命名、删除<br>**macOS · Finder**：右键菜单和工具栏「⋯」菜单 | 把次要操作（导出、复制链接、删除）收纳到卡片右上角「⋯」DropdownMenu 中，危险项用红字放最末并加分隔线。 |

### ✏️ 输入选择（6）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **筛选芯片**（一排椭圆形过滤标签） | FilterChip | Filter Pill / Capsule Button | **Android · Google 地图**：搜索框下方「餐厅 / 加油站 / 咖啡 / 酒店」<br>**Android · Google Play**：「评分 4+ / 免费 / 编辑精选」筛选<br>**iOS · Apple 相册**：「媒体类型」等筛选胶囊 | 将 Filter Chip 高度设为 32–36dp，横向 spacing 8dp，选中态填充主题色并配白字，未选中用白底细灰描边。 |
| **搜索框**（放大镜输入框） | SearchBar / DockedSearchBar | Search Field (.searchable) | **Android · 微信**：顶部放大镜搜索<br>**iOS · Apple 设置**：大标题下方的搜索框<br>**Web · 淘宝网页版**：顶部大号商品搜索框 | 把 Search Bar 高度压紧到 40dp，圆角 999dp 或 12dp，左侧放大镜图标，输入非空时右侧显示清空 `×`。 |
| **文本输入框**（填字框） | OutlinedTextField / TextField / BasicTextField | TextField / TextEditor | **Android · Google 账号登录**：带浮动标签的邮箱输入框<br>**iOS · Apple 备忘录**：全屏文本编辑区域<br>**Web · Stripe Checkout**：卡号、有效期、CVC 输入框 | 统一使用单行 OutlinedTextField（或简约分组行 BasicTextField），聚焦描边改主题色，数字字段设 numeric keyboard。 |
| **数量步进器**（减号 数字 加号（- 1 +）） | Custom Stepper Row (无官方独立控件) | Stepper (SwiftUI Stepper) | **Android · 京东**：购物车商品「− 1 +」<br>**Android · 美团外卖**：菜品右侧「− 1 +」<br>**Web · Booking.com**：人数选择：成人、儿童「− 2 +」 | 把「− 数量 +」做成瘦身浅暖胶囊 Stepper（视觉高 30dp、触控热区保留 44dp），中间数字启用 tabular-nums 等宽。 |
| **开关**（滑动开/关按钮） | Switch | Toggle (.switch) | **iOS · Apple 设置**：飞行模式、Wi‑Fi 开关<br>**Android · Android 设置**：蓝牙、深色主题开关<br>**Windows · Windows 11 设置**：「开 / 关」切换 | 给立即生效的布尔设置使用 Switch，与左侧标题垂直居中对齐，整行点击都可切换并保持 48dp 行高。 |
| **日期 / 时间选择器**（选日子 / 拨钟点弹框） | DatePicker / DateRangePicker / TimePicker | DatePicker (.wheel / .graphical) | **iOS · Apple 日历**：新建日程的滚轮或日历式日期选择<br>**Android · Google 日历**：Material 日期选择器对话框<br>**Web · 携程 / Airbnb**：入住、离店的双月日期范围选择 | 用底部抽屉包裹 DatePicker/TimePicker 替代纯文本日期输入，同时保留快速输 `20261229` 的兼容入口。 |

### 👆 按钮操作（7）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **悬浮操作按钮**（右下角浮着的圆按钮/胶囊） | FloatingActionButton / ExtendedFloatingActionButton | Floating Pill / Toolbar Primary Button | **Android · Gmail**：右下角「写邮件」扩展 FAB<br>**Android · Google 日历**：右下角「+」新建日程<br>**Android · Google Keep**：右下角新建笔记 | 右下角放置 ExtendedFAB（图标 + 短动词，如「拍照入库」），距右/底部导航栏各 16dp，圆角 16dp 或胶囊。 |
| **按钮层级（主/次/描边/文字）**（实心大按钮 vs 空心框 vs 纯字） | Button / FilledTonalButton / OutlinedButton / TextButton | Prominent / Tinted / Bordered / Plain | **Web · GitHub**：绿色「Create repository」主按钮 + 灰色次按钮<br>**Web · Stripe**：紫色主按钮 + 白色描边次按钮<br>**iOS · 系统弹窗**：粗体主操作 + 普通「取消」 | 按权重区分按钮：主操作用 Filled Primary，次操作用 Outlined/Tonal，取消或「导出日历 ›」用 Text/Ghost，不要满屏都是实心按钮。 |
| **顶栏右侧胶囊按钮**（右上角「回今天」/「已下架」） | TopAppBar actions slot + Pill Surface | Toolbar Capsule Button | **iOS · Apple 日历**：右上角「+」和搜索<br>**Android · Google 日历**：右上角「今天」日期按钮<br>**Web · Notion**：右上角「分享」按钮 | 在 TopAppBar trailing 槽位放一枚浅底圆角胶囊（height 32–36dp，左右 padding 12dp），与主标题严格垂直居中。 |
| **图标按钮**（纯图标小按钮（如 + / ⚙ / ×）） | IconButton / FilledIconButton | Icon Button (SF Symbols) | **Android · Gmail**：邮件顶部归档、删除、标为未读图标<br>**Web · YouTube**：视频下方点赞、分享图标<br>**Windows · VS Code**：侧栏标题右侧的新建文件、刷新图标 | 使用 IconButton，图标大小 24dp、点击热区 ≥44dp，务必填写 contentDescription / aria-label。 |
| **命令面板（⌘K）**（全局快捷键搜索弹框） | — | —（iPadOS 外接键盘可用） | **Windows · VS Code**：Ctrl+Shift+P 命令面板<br>**Web · Linear**：⌘K 全局命令<br>**Web · GitHub**：⌘K 命令面板 | 接入全局快捷键 Cmd/Ctrl+K 唤起居中的 Command Palette，支持模糊搜索页面跳转与高频动作，Esc 关闭。 |
| **工具栏 / 命令栏**（顶上一排操作图标条） | BottomAppBar / TopAppBar actions | Toolbar (Navigation/Bottom) | **Windows · Microsoft Word**：顶部功能区（Ribbon）<br>**Windows · 文件资源管理器**：顶部命令栏：新建、剪切、复制、排序<br>**macOS · Pages**：窗口顶部工具栏 | 在主内容区上方加 44px 高 Toolbar/CommandBar，左侧放主要新建动作，右侧放筛选与视图切换，溢出项收进 `⋯`。 |
| **带右箭头的文字链接**（导出日历 › / 查看全部 ›） | TextButton / Clickable Row + ChevronRight | Disclosure Link (Label ›) | **iOS · Apple 设置**：每行右侧的灰色「›」<br>**Web · Apple 官网**：「进一步了解 ›」<br>**Android · Google 设置**：「查看全部」链接 | 次要跳转使用无边框 Text Action + 右箭头 `›`，字号 13–14sp、用主色或弱对比色，避免做成臃肿大按钮。 |

### 📊 列表数据（6）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **列表项 / 分组行**（一行设置 / 一条记录） | ListItem (leading/headline/supporting/trailing) | List Row (Form Inset Grouped) | **iOS · Apple 设置**：图标 + 标题 + 右侧值 + ›<br>**Android · 微信**：聊天列表：头像、名字、最后一条消息、时间<br>**Web · Gmail**：发件人、主题、摘要、时间 | 采用标准 ListItem 四槽位布局（leading 缩略图 48dp、headline 加粗、supporting 浅灰等宽日期、trailing 徽章或操作），最小行高 56dp。 |
| **数据表格**（带排序筛选的二维表） | —（移动端改用 Card 列表） | —（iPadOS 宽屏可用 Table） | **Web · Stripe 控制台**：付款列表：金额、状态、客户、日期<br>**Web · Airtable**：多列数据表<br>**Windows · Microsoft Excel**：工作表 | 表头加 sticky，数值列右对齐并启用 tabular-nums，操作列固定在最右，行高 40–44px 并加柔和 hover 底色。 |
| **树形目录**（能一层层展开的文件夹树） | — | OutlineGroup (macOS/iPadOS) | **Windows · VS Code**：左侧文件资源管理器<br>**macOS · Finder**：列表视图里的三角展开文件夹<br>**Windows · 注册表编辑器**：左侧注册表树 | 每级缩进 16px，左侧放统一对齐的展开/收起 chevron 箭头，当前打开文件整行浅底高亮。 |
| **日历网格 / 跨月灰显日期**（一个月的小方块格子） | Custom 7-col Grid / DatePicker Grid | UICalendarView | **iOS · Apple 日历**：月视图，上下月日期灰显<br>**Android · Google 日历**：月视图网格<br>**Web · Google 日历网页版**：月视图 | 按周一为首列排 7 列网格，隐藏或极淡显示 Out-of-Month 跨月日期，选中日期用 1.5dp 描边，今天用主色实心圆。 |
| **事件圆点**（日期下面的小彩点） | Canvas / Box 5-6dp Circle | Marker Dot | **iOS · Apple 日历**：月视图日期下的小圆点<br>**Android · 三星日历**：有日程的日期下有色点<br>**Web · Google 日历网页版**：左侧小月历中有日程的日期 | 把孤立的 6dp Event Dot 升级为「同色浅底 Wash + 同色 Bold 数字 + 5dp 高饱和圆点」三层冗余显示。 |
| **对话气泡**（聊天左右那个圆角框） | Surface(RoundedCornerShape(16.dp)) | Message Bubble | **iOS · iMessage**：蓝色自己、灰色对方的气泡<br>**Android · 微信**：绿色自己、白色对方<br>**Web · ChatGPT**：用户灰色气泡、AI 无底色正文 | 用户与助手统一采用对称 16dp 圆角气泡，内边距 14×10dp，AI 长思考过程内嵌进同一张气泡顶部可折叠区。 |

### 🔔 反馈状态（4）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **徽章 / 状态标签 / 图例胶囊**（小彩标（今天下架 / 逾期 / 3）） | Badge / BadgedBox / Custom Pill | Badge / Capsule Label | **Android · 微信**：底栏「微信」图标上的红色未读数<br>**iOS · App Store**：「更新」角标<br>**Web · GitHub**：PR 的 Open / Merged / Closed 状态胶囊 | 状态徽章统一用全圆角胶囊（height 22–26dp、horizontal padding 8–10dp），使用浅底色 + 同色深字，数字用 tabular-nums。 |
| **轻提示 / 悬浮胶囊通知**（底部闪一下消失的小字条） | SnackbarHost / Toast | Transient HUD / Toast Banner | **Android · Gmail**：底部「已归档」黑色提示条<br>**Android · Google 相册**：「已移到回收站」<br>**Web · Vercel**：右下角「Copied to clipboard」 | 下架/保存成功后用底部悬浮 Toast/Snackbar 提示 2 秒自动消失，绝不占列表固定高度；重要可逆操作附「撤销」按钮。 |
| **页内横幅 / 信息条**（顶上常驻的黄/红提醒条） | Material Banner (Card Strip) | Inline Notice Banner | **Web · GitHub**：仓库顶部「This repository has been archived」黄色横幅<br>**Windows · Microsoft Word**：受保护视图的黄色消息栏<br>**Web · Gmail**：顶部「启用桌面通知」提示条 | 需要持续提醒但不阻塞操作的提示用 InfoBar/Banner 放在顶栏下方，左侧带语义色图标与竖条，右侧放 1 个短动作。 |
| **空状态**（没数据时中间那块提示） | Centered Empty State Slot | ContentUnavailableView | **Web · Gmail**：清空收件箱后的插图与「没有新邮件」<br>**Web · GitHub**：新仓库的「Quick setup」引导页<br>**iOS · Apple 备忘录**：文件夹为空时的「没有备忘录」 | 列表为空时渲染居中的 Empty State：淡灰图标 + 「暂无符合条件的记录」+ 一个「清除筛选」或「立即添加」按钮。 |

### 🎨 空间质感（7）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **外边距 / 内边距 / 间距**（边距 / 缝隙 / 太挤了） | Modifier.padding() / Arrangement.spacedBy() | .padding() / spacing: | **iOS · Apple 设置**：分组卡左右 16pt 外边距，行内 16pt 内边距<br>**Android · Material 3 应用**：页面左右 16dp，卡片之间 8–12dp<br>**Web · Stripe 官网**：区块之间大段留白 | 按 4pt/4dp 网格收紧间距：页面水平边距 16dp，分段控件与筛选芯片之间 gap 8dp，卡片内边距 12dp。 |
| **圆角半径**（有多圆 / 直角还是椭圆） | RoundedCornerShape(16.dp) | Continuous Corner (.continuous) | **iOS · iOS 应用图标**：连续曲率圆角（Squircle）<br>**Android · Material 3**：卡片 12dp、对话框 28dp、按钮全圆角<br>**Windows · Windows 11**：窗口 8px、控件 4px 圆角 | 统一全站圆角家族：胶囊 999dp、小缩略图 8–10dp、卡片与气泡 16dp、底部抽屉顶角 24dp。 |
| **细分割线 / 发丝线**（中间那根很细的灰线） | HorizontalDivider(thickness = 0.5.dp) | Divider / Hairline Separator | **iOS · Apple 设置**：行与行之间的极细灰线<br>**Web · GitHub**：文件列表行线<br>**macOS · Finder**：列表视图行线 | 把粗重分割线改成 0.5dp 的 Hairline Divider（浅暖灰/alpha 0.7），左侧按需与文字对齐缩进。 |
| **字重（中文 Bold vs SemiBold）**（加粗看不出来） | FontWeight.Bold (700) vs SemiBold (600) | .fontWeight(.semibold / .bold) | **Android · 微信**：聊天列表名字用粗体，摘要用常规<br>**iOS · Apple 中文界面**：苹方 Semibold 做标题<br>**Web · 知乎**：标题粗体、正文常规 | 把所有需要强调的中文小标题和行内 **加粗** 从 FontWeight.SemiBold(600) 改为 FontWeight.Bold(700)，让层次在真机上一眼可辨。 |
| **等宽数字**（数字变来变去不抖动） | fontFeatureSettings = 'tnum' | .monospacedDigit() | **iOS · Apple 时钟**：秒表数字等宽，跳动时不左右晃<br>**Web · Stripe 控制台**：金额列右对齐等宽数字<br>**Windows · 任务管理器**：CPU / 内存百分比列 | 为所有日期、金额、数量、计时器数字开启等宽数字（tabular-nums / fontFeatureSettings = 'tnum'），确保列对齐且不抖动。 |
| **语义浅底色 / 柔底**（淡淡的有色背景块） | primaryContainer / *Wash Token | Tinted Background (opacity ~0.12) | **Web · GitHub**：Merged 紫色浅底标签<br>**Web · Linear**：优先级浅色底<br>**iOS · Apple 提醒事项**：列表彩色圆形图标底 | 状态色采用三层语义搭配：浅底色块（Tinted Wash）+ 同色 Bold 粗字 + 高饱和圆点/徽章，避免使用高饱和纯色铺满背景。 |
| **单行溢出省略**（字太长自动变「…」） | maxLines = 1, overflow = TextOverflow.Ellipsis | .lineLimit(1).truncationMode(.tail) | **Android · 微信**：聊天列表最后一条消息过长显示「…」<br>**Web · Gmail**：邮件摘要截断<br>**macOS · Finder**：长文件名中间省略 | 给卡片标题加上 `Modifier.weight(1f)` + `maxLines = 1` + `TextOverflow.Ellipsis`，防止长名称把右侧徽章和按钮挤出屏幕。 |

### ♿ 手势无障碍（5）

| 中文（俗称） | Android M3 / Compose | Apple iOS / macOS | 真实软件案例（节选） | 一句话微调 Prompt |
| --- | --- | --- | --- | --- |
| **最小触控热区（热区解耦）**（按钮看着小但要好点中） | minimumInteractiveComponentSize() (48dp) | 44×44 pt Minimum Tap Area | **iOS · Apple HIG**：最小 44×44pt 点击区域<br>**Android · Material 3**：最小 48×48dp 触控区<br>**Web · WCAG 2.2**：目标尺寸至少 24×24 CSS px | 视觉尺寸保持紧凑精致（如 30dp），但外层 clickable 热区必须满足 `heightIn(min = 44.dp)`，先写 `.clickable` 再写 `.padding`。 |
| **程序滚动与手势拖拽分离**（自动滚底把刚弹的键盘收掉了） | collectIsDraggedAsState() (非 isScrollInProgress) | DragGesture / scrollDismissesKeyboard(.interactively) | **Android · 微信**：新消息自动滚到底时不收起键盘，手指拖动才收<br>**iOS · iMessage**：自动滚到最新消息与手动拖拽区分处理<br>**Web · Claude**：回答生成时自动跟随，手动上滑后停止跟随 | 使用 `listState.interactionSource.collectIsDraggedAsState()` 区分真实手指拖拽与程序 scrollToItem，只有手指拖拽才收起键盘或暂停跟底。 |
| **键盘焦点环**（按 Tab 键高亮的蓝框） | Focus Indication (TV/键盘) | Focus Effect (iPadOS/tvOS) | **Web · GitHub**：Tab 键切换时按钮外的蓝色焦点框<br>**macOS · 系统设置**：键盘导航时的蓝色焦点环<br>**Windows · Windows 11**：控件外的黑白双层焦点框 | 保留并美化 `:focus-visible` 焦点环（2px 主题色外描边 + 2px offset），鼠标点击不显示、键盘 Tab 清晰可见。 |
| **草稿跨页留存（状态生存期）**（切走再回来打的字还在） | ViewModel StateFlow (非局部 remember) | Observable / AppState | **Android · 微信**：没发出的文字切走再回来还在，列表显示「[草稿]」<br>**Web · Gmail**：未发送邮件自动保存草稿<br>**Web · Slack**：频道输入框草稿保留 | 将未发送输入框草稿从页面局部 remember/useState 提升到 ViewModel/Store 中，仅在用户真正发送或主动清空时才重置。 |
| **软键盘收起时机**（点外面/发完消息键盘收下去） | LocalSoftwareKeyboardController + clearFocus | scrollDismissesKeyboard / focusState = false | **Android · 微信**：发送后键盘保留以便连发，点列表空白处收起<br>**iOS · iMessage**：下拉对话列表交互式收起键盘<br>**Web · 手机网页表单**：点「完成」收起键盘 | 移动端在发送、轻点空白和真实拖拽列表时调用 hideKeyboard + clearFocus；桌面/Web 端发送后保留焦点。 |

## 四、项目实战追加区（长期复用模板）

每次在新项目里踩到叫不出名字的 UI 坑，按下面格式往下补一条，或同步加进 `data.js`：

| 日期 / 项目 | 截图痛点 | 查到的专业名词 | 一句话微调 Prompt | 备注 |
| --- | --- | --- | --- | --- |
| YYYY-MM-DD / 示例项目 | （例如：底部栏和输入法打架） | （例如：WindowInsets.ime / imePadding） | （可直接复制的修改指令） | （真机 ROM / 边界说明） |

---

相关文件：[使用说明](README.md) · [软件解剖案例库](software-cases.md) · [百科全书大全版](encyclopedia.md) · [交互式可视化手册](index.html) · [一页总览图](overview.html)
