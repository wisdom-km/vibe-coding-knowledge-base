# 主流软件 UI 解剖案例库（30 类软件 · 249 处部位映射）

> 自动同步自 [gallery.js](gallery.js) 与 [data.js](data.js)（v1.0.0，更新于 2026-12-29）。
> 覆盖 **手机端 12 类 / Web 端 10 类 / 桌面端 8 类**，共 **249** 处真实软件部位→专业名词映射。可点击交互版见 [index.html](index.html) 第 2 节。

## 目录

- [一、手机端软件（12 类）](#mobile)
  - [即时通讯](#g-im)（微信 · WhatsApp · Telegram · iMessage）
  - [电商购物](#g-shop)（淘宝 · 京东 · 拼多多 · Amazon）
  - [地图导航](#g-map)（高德地图 · Google 地图 · Apple 地图）
  - [音乐播客](#g-music)（Spotify · Apple 音乐 · 网易云音乐 · QQ 音乐）
  - [短视频社区](#g-video)（抖音 · TikTok · 快手 · 小红书）
  - [支付金融](#g-pay)（支付宝 · 微信支付 · 招商银行 · PayPal）
  - [外卖本地生活](#g-delivery)（美团 · 饿了么 · Uber Eats）
  - [系统设置](#g-settings)（iOS 设置 · Android 设置 · 微信设置页）
  - [日历待办](#g-calendar)（Google 日历 · Apple 日历 · 滴答清单 · Todoist）
  - [相册图库](#g-photos)（Google 相册 · Apple 相册 · 小米相册）
  - [AI 对话](#g-ai-mobile)（豆包 · ChatGPT · DeepSeek · Gemini）
  - [健康运动](#g-health)（Apple 健康 · Keep · Strava · 华为运动健康）
- [二、Web 端软件（10 类）](#web)
  - [SaaS 管理后台](#g-saas-admin)（Stripe 控制台 · Shopify 后台 · Ant Design Pro）
  - [项目协作](#g-pm)（Linear · Jira · Asana · 飞书项目）
  - [AI 对话网页](#g-ai-web)（ChatGPT · Claude · Gemini · DeepSeek）
  - [文档网站](#g-docs)（MDN · Stripe 文档 · OpenAI 文档 · Tailwind 文档）
  - [邮箱](#g-mail-web)（Gmail · Outlook 网页版 · QQ 邮箱）
  - [电商网站](#g-ecommerce-web)（Amazon · 淘宝网页版 · 京东网页版）
  - [官网落地页](#g-landing)（Apple 官网 · Stripe 官网 · Vercel 官网）
  - [云控制台 / 监控](#g-cloud-console)（AWS 控制台 · Grafana · Vercel · Supabase）
  - [在线设计 / 白板](#g-design-web)（Figma · Canva · Miro · 即时设计）
  - [笔记知识库](#g-notes-web)（Notion · 飞书文档 · 语雀 · Obsidian Publish）
- [三、桌面端软件（8 类）](#desktop)
  - [代码编辑器 / IDE](#g-ide)（VS Code · Cursor · Xcode · JetBrains）
  - [办公文档](#g-office)（Microsoft Word · Excel · WPS · Pages）
  - [文件管理](#g-file-manager)（Finder · Windows 文件资源管理器 · Total Commander）
  - [图像 / 视频创作](#g-creative)（Photoshop · Premiere Pro · 剪映专业版 · Final Cut Pro · DaVinci Resolve）
  - [3D / 工程软件](#g-3d)（Blender · AutoCAD · Unity · Unreal Engine）
  - [桌面通讯协作](#g-chat-desktop)（Slack · Microsoft Teams · 飞书 · 企业微信桌面版）
  - [系统设置](#g-system-settings)（macOS 系统设置 · Windows 11 设置）
  - [浏览器](#g-browser)（Chrome · Edge · Safari · Arc）

<a id="mobile"></a>

## 一、手机端软件（12 类）

<a id="g-im"></a>

### 即时通讯

- **代表软件**：微信 · WhatsApp · Telegram · iMessage
- **结构要点**：列表 + 对话两层结构。重点是输入栏和键盘的配合、长消息列表的性能。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **顶部应用栏 / 顶栏**<br>`Top App Bar` | Android: TopAppBar / CenterAlignedTopAppBar<br>iOS: Navigation Bar | 居中标题「微信」，右侧「+」 |
| 标题下 | **搜索框**<br>`Search Bar` | Android: SearchBar / DockedSearchBar<br>iOS: Search Field (.searchable) | 搜索聊天记录和联系人 |
| 列表 | **列表项 / 分组行**<br>`List Item / List Row` | Android: ListItem (leading/headline/supporting/trailing)<br>iOS: List Row (Form Inset Grouped) | 头像 + 名字 + 最后一条消息 + 时间 |
| 列表行 | **左滑/右滑快捷操作**<br>`Swipe-to-Dismiss / Swipe Actions` | Android: SwipeToDismissBox<br>iOS: .swipeActions() | 左滑：标为未读、删除 |
| 头像右上 | **徽章 / 状态标签 / 图例胶囊**<br>`Badge / Status Tag / Pill Legend` | Android: Badge / BadgedBox / Custom Pill<br>iOS: Badge / Capsule Label | 红色未读数 |
| 对话页 | **对话气泡**<br>`Chat Bubble / Message Turn` | Android: Surface(RoundedCornerShape(16.dp))<br>iOS: Message Bubble | 自己和对方两种颜色的气泡 |
| 对话页底部 | **软键盘插入区**<br>`IME Inset` | Android: WindowInsets.ime / imePadding()<br>iOS: Keyboard Safe Area | 输入栏跟着键盘上移 |
| 对话页 | **草稿跨页留存（状态生存期）**<br>`State Hoisting / Draft Persistence` | Android: ViewModel StateFlow (非局部 remember)<br>iOS: Observable / AppState | 没发的字切走再回来还在 |
| 底部 | **底部导航栏**<br>`Bottom Navigation Bar` | Android: NavigationBar / NavigationBarItem<br>iOS: Tab Bar | 微信、通讯录、发现、我 |

<a id="g-shop"></a>

### 电商购物

- **代表软件**：淘宝 · 京东 · 拼多多 · Amazon
- **结构要点**：搜索和筛选是入口，商品卡片是主体，购物车用步进器改数量。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **搜索框**<br>`Search Bar` | Android: SearchBar / DockedSearchBar<br>iOS: Search Field (.searchable) | 大号商品搜索框 |
| 搜索框下 | **筛选芯片横滚行**<br>`Horizontally Scrollable Chip Row` | Android: LazyRow / horizontalScroll<br>iOS: ScrollView(.horizontal) | 频道横滑：推荐、手机、服饰 |
| 首页上部 | **轮播 / 横滑画廊**<br>`Carousel / Horizontal Pager` | Android: HorizontalPager / M3 Carousel<br>iOS: TabView(.page) / Horizontal ScrollView | 活动 Banner 轮播 |
| 主体 | **缩略图**<br>`Thumbnail` | Android: Image (ContentScale.Crop, 256px decode)<br>iOS: Thumbnail Image (.scaledToFill) | 商品方图 1:1 |
| 主体 | **宽高比锁（防跳动）**<br>`Aspect Ratio / CLS Prevention` | Android: Modifier.aspectRatio(1f)<br>iOS: .aspectRatio(contentMode:) | 图片未加载时按比例占位 |
| 结果页 | **筛选芯片**<br>`Filter Chip` | Android: FilterChip<br>iOS: Filter Pill / Capsule Button | 销量、价格、品牌筛选 |
| 筛选抽屉 | **筛选重置入口**<br>`Reset Filters Action` | Android: TextButton('重置')<br>iOS: Clear All Button | 右下「重置 / 确定」 |
| 购物车 | **数量步进器**<br>`Stepper / Quantity Selector` | Android: Custom Stepper Row (无官方独立控件)<br>iOS: Stepper (SwiftUI Stepper) | 「− 1 +」改数量 |
| 底部 | **底部导航栏**<br>`Bottom Navigation Bar` | Android: NavigationBar / NavigationBarItem<br>iOS: Tab Bar | 首页、分类、购物车、我的 |

<a id="g-map"></a>

### 地图导航

- **代表软件**：高德地图 · Google 地图 · Apple 地图
- **结构要点**：地图铺满整屏，所有控件都浮在地图上，详情用可拖动的底部面板。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 整屏 | **边到边沉浸式**<br>`Edge-to-Edge` | Android: enableEdgeToEdge()<br>iOS: Ignore Safe Area (background only) | 地图画到状态栏和手势条下面 |
| 顶部 | **搜索框**<br>`Search Bar` | Android: SearchBar / DockedSearchBar<br>iOS: Search Field (.searchable) | 悬浮搜索框 |
| 搜索框下 | **筛选芯片**<br>`Filter Chip` | Android: FilterChip<br>iOS: Filter Pill / Capsule Button | 餐厅、加油站、酒店 |
| 底部 | **常驻底部面板**<br>`Standard Bottom Sheet` | Android: BottomSheetScaffold<br>iOS: Non-modal Sheet (largestUndimmedDetent) | 常驻的探索面板 |
| 面板顶部 | **抽屉拖动手柄**<br>`Drag Handle` | Android: BottomSheetDefaults.DragHandle()<br>iOS: Grabber (prefersGrabberVisible) | 灰色短横条 |
| 面板 | **抽屉停靠高度档位**<br>`Sheet Detents` | Android: skipPartiallyExpanded<br>iOS: .presentationDetents([.medium, .large]) | 小、中、大三档停靠 |
| 右侧 | **图标按钮**<br>`Icon Button` | Android: IconButton / FilledIconButton<br>iOS: Icon Button (SF Symbols) | 定位、图层按钮 |
| 层级 | **层级堆叠上下文**<br>`Z-Index / Elevation Layering` | Android: zIndex() / Modal Layer<br>iOS: zIndex(_:) / Sheet Presentation Layer | 地图 < 浮动按钮 < 面板 < 弹窗 |

<a id="g-music"></a>

### 音乐播客

- **代表软件**：Spotify · Apple 音乐 · 网易云音乐 · QQ 音乐
- **结构要点**：播放控制要在任何页面都能碰到，所以有常驻的迷你播放条。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **大标题折叠顶栏**<br>`Large / Collapsing Top App Bar` | Android: MediumTopAppBar / LargeTopAppBar<br>iOS: Large Title Navigation Bar | 大字「资料库」随滚动折叠 |
| 主体 | **轮播 / 横滑画廊**<br>`Carousel / Horizontal Pager` | Android: HorizontalPager / M3 Carousel<br>iOS: TabView(.page) / Horizontal ScrollView | 推荐歌单横滑 |
| 列表 | **列表项 / 分组行**<br>`List Item / List Row` | Android: ListItem (leading/headline/supporting/trailing)<br>iOS: List Row (Form Inset Grouped) | 封面 + 歌名 + 歌手 + ⋯ |
| 行尾 | **溢出菜单（⋯）**<br>`Overflow Menu` | Android: MoreVert (⋮) DropdownMenu<br>iOS: Ellipsis Menu (⋯) | 下一首播放、加入歌单 |
| 底栏上方 | **迷你悬浮控制条**<br>`Mini Player / Persistent Dock Bar` | Android: Docked Mini Player above NavigationBar<br>iOS: Accessory Mini Player | 正在播放的迷你条 |
| 列表底部 | **滚动内容内边距**<br>`Scroll Content Padding` | Android: contentPadding = PaddingValues(bottom = 88.dp)<br>iOS: .safeAreaInset(edge: .bottom) | 给迷你条留出高度 |
| 播放页 | **滑块**<br>`Slider / Range Slider` | Android: Slider / RangeSlider<br>iOS: Slider | 播放进度条 |
| 底部 | **底部导航栏**<br>`Bottom Navigation Bar` | Android: NavigationBar / NavigationBarItem<br>iOS: Tab Bar | 首页、搜索、资料库 |

<a id="g-video"></a>

### 短视频社区

- **代表软件**：抖音 · TikTok · 快手 · 小红书
- **结构要点**：全屏沉浸内容 + 叠加的操作按钮，评论用半屏抽屉，不离开视频。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 整屏 | **边到边沉浸式**<br>`Edge-to-Edge` | Android: enableEdgeToEdge()<br>iOS: Ignore Safe Area (background only) | 视频铺满，状态栏透明 |
| 顶部 | **选项卡 / 标签栏**<br>`Tabs / Tab Bar` | Android: TabRow / ScrollableTabRow<br>iOS: Segmented / Underline Tab Bar | 「关注 / 推荐」 |
| 右侧 | **图标按钮**<br>`Icon Button` | Android: IconButton / FilledIconButton<br>iOS: Icon Button (SF Symbols) | 点赞、评论、收藏、分享竖排 |
| 评论 | **底部抽屉 / 半屏弹窗**<br>`Bottom Sheet` | Android: ModalBottomSheet / BottomSheetScaffold<br>iOS: Sheet (presentationDetents) | 从下往上拉出的评论区 |
| 评论顶部 | **抽屉拖动手柄**<br>`Drag Handle` | Android: BottomSheetDefaults.DragHandle()<br>iOS: Grabber (prefersGrabberVisible) | 拖动可关闭 |
| 上滑 | **底部滚动锚点**<br>`Scroll Sentinel / Bottom Anchor` | Android: LazyColumn item(key = 'bottom-anchor')<br>iOS: ScrollViewReader Anchor ID | 自动加载下一批 |
| 双击 | **触感反馈**<br>`Haptic Feedback` | Android: LocalHapticFeedback / HapticFeedbackConstants<br>iOS: UIImpactFeedbackGenerator / .sensoryFeedback | 点赞时的轻震 |
| 底部 | **底部导航栏**<br>`Bottom Navigation Bar` | Android: NavigationBar / NavigationBarItem<br>iOS: Tab Bar | 首页、朋友、+、消息、我 |

<a id="g-pay"></a>

### 支付金融

- **代表软件**：支付宝 · 微信支付 · 招商银行 · PayPal
- **结构要点**：每一步都要可确认、不能重复提交，金额用等宽数字。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 首页 | **指标卡 / 数据概览卡**<br>`Stat Card / KPI Card` | Android: ElevatedCard / Surface<br>iOS: Summary Card | 总资产、本月支出 |
| 金额 | **等宽数字**<br>`Tabular Numerals (tnum)` | Android: fontFeatureSettings = 'tnum'<br>iOS: .monospacedDigit() | 数字等宽右对齐 |
| 付款按钮 | **提交中按钮态**<br>`Loading / Busy Button` | Android: Button(enabled = !busy) + Spinner<br>iOS: Button Disabled + ProgressView | 提交中转圈并禁用 |
| 确认 | **模态对话框 / 居中弹窗**<br>`Dialog / Modal` | Android: AlertDialog / BasicAlertDialog<br>iOS: Alert / Modal Sheet | 「确认付款 ¥xx？」 |
| 按钮文案 | **动作动词按钮文案**<br>`Action-Oriented Button Copy` | Android: Clear Verb Labels<br>iOS: HIG Button Naming | 写「付款」而不是「确定」 |
| 处理中 | **不可关闭进度锁**<br>`Blocking Progress Dialog` | Android: Dialog(dismissOnBackPress = false)<br>iOS: Modal Progress Overlay | 不可关闭的处理进度 |
| 失败 | **错误态 / 降级提示**<br>`Error State / Inline Validation` | Android: Supporting Error Text / Error Card<br>iOS: Inline Error Notice | 余额不足、网络失败的说明 |
| 账单 | **吸顶分组标题**<br>`Sticky Header` | Android: LazyColumn stickyHeader<br>iOS: LazyVStack pinnedViews: [.sectionHeaders] | 按月份分组吸顶 |

<a id="g-delivery"></a>

### 外卖本地生活

- **代表软件**：美团 · 饿了么 · Uber Eats
- **结构要点**：左侧分类 + 右侧菜品的双列结构，底部常驻购物车条。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **搜索框**<br>`Search Bar` | Android: SearchBar / DockedSearchBar<br>iOS: Search Field (.searchable) | 搜商家和菜品 |
| 店铺页左侧 | **侧边导航轨**<br>`Navigation Rail` | Android: NavigationRail / NavigationRailItem<br>iOS: Compact Sidebar (iPadOS) | 菜品分类竖排 |
| 店铺页右侧 | **列表项 / 分组行**<br>`List Item / List Row` | Android: ListItem (leading/headline/supporting/trailing)<br>iOS: List Row (Form Inset Grouped) | 菜品图 + 名称 + 价格 |
| 菜品右侧 | **数量步进器**<br>`Stepper / Quantity Selector` | Android: Custom Stepper Row (无官方独立控件)<br>iOS: Stepper (SwiftUI Stepper) | 「− 1 +」 |
| 分类标题 | **吸顶分组标题**<br>`Sticky Header` | Android: LazyColumn stickyHeader<br>iOS: LazyVStack pinnedViews: [.sectionHeaders] | 滚动时分类名吸顶 |
| 底部 | **迷你悬浮控制条**<br>`Mini Player / Persistent Dock Bar` | Android: Docked Mini Player above NavigationBar<br>iOS: Accessory Mini Player | 购物车条：已选数量和去结算（同类常驻条） |
| 下单 | **步骤条 / 向导**<br>`Stepper / Progress Wizard` | Android: Step Indicator / Multi-step Flow<br>iOS: Progress Steps | 确认地址 → 支付 → 完成 |

<a id="g-settings"></a>

### 系统设置

- **代表软件**：iOS 设置 · Android 设置 · 微信设置页
- **结构要点**：分组列表是标准答案：分组标题 + 白底卡 + 每行一个开关或箭头。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **大标题折叠顶栏**<br>`Large / Collapsing Top App Bar` | Android: MediumTopAppBar / LargeTopAppBar<br>iOS: Large Title Navigation Bar | 大字「设置」 |
| 标题下 | **搜索框**<br>`Search Bar` | Android: SearchBar / DockedSearchBar<br>iOS: Search Field (.searchable) | 搜索设置项 |
| 分组 | **卡片**<br>`Card` | Android: Card / ElevatedCard / OutlinedCard<br>iOS: Grouped Card / Inset Grouped Row | 白底圆角分组卡 |
| 分组上方 | **分组小标题**<br>`Section Header / Group Label` | Android: TitleSmall / LabelMedium Header<br>iOS: Section Header (Form) | 灰色小标题 |
| 行 | **列表项 / 分组行**<br>`List Item / List Row` | Android: ListItem (leading/headline/supporting/trailing)<br>iOS: List Row (Form Inset Grouped) | 图标 + 名称 + 右侧值 |
| 行尾 | **带右箭头的文字链接**<br>`Text Action with Chevron` | Android: TextButton / Clickable Row + ChevronRight<br>iOS: Disclosure Link (Label ›) | 灰色「›」进入下一级 |
| 行尾 | **开关**<br>`Switch / Toggle` | Android: Switch<br>iOS: Toggle (.switch) | 开关 |
| 行线 | **内缩分割线**<br>`Inset Divider` | Android: HorizontalDivider(Modifier.padding(start = 72.dp))<br>iOS: List Row Separator Inset | 从文字左边开始的内缩线 |
| 分组底部 | **行内辅助说明**<br>`Supporting / Helper Text` | Android: TextField supportingText<br>iOS: Footer Caption (Form) | 灰色说明脚注 |

<a id="g-calendar"></a>

### 日历待办

- **代表软件**：Google 日历 · Apple 日历 · 滴答清单 · Todoist
- **结构要点**：月历网格 + 选中日期的列表。颜色表达紧急程度，必须配文字。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部右侧 | **顶栏右侧胶囊按钮**<br>`Trailing Action Pill` | Android: TopAppBar actions slot + Pill Surface<br>iOS: Toolbar Capsule Button | 「今天」回到当天 |
| 顶部 | **分段控制器**<br>`Segmented Button / Segmented Control` | Android: SingleChoiceSegmentedButtonRow<br>iOS: Segmented Control (Picker .segmented) | 日、周、月切换 |
| 主体 | **日历网格 / 跨月灰显日期**<br>`Calendar Grid / Out-of-Month Dates` | Android: Custom 7-col Grid / DatePicker Grid<br>iOS: UICalendarView | 月视图，跨月日期灰显 |
| 日期下 | **事件圆点**<br>`Event Dot / Indicator Dot` | Android: Canvas / Box 5-6dp Circle<br>iOS: Marker Dot | 有日程的小圆点 |
| 格子底色 | **语义浅底色 / 柔底**<br>`Tinted Wash / Container Color` | Android: primaryContainer / *Wash Token<br>iOS: Tinted Background (opacity ~0.12) | 按状态的浅色底 |
| 图例 | **徽章 / 状态标签 / 图例胶囊**<br>`Badge / Status Tag / Pill Legend` | Android: Badge / BadgedBox / Custom Pill<br>iOS: Badge / Capsule Label | 逾期、临期、计划胶囊 |
| 颜色 | **非纯色依赖（冗余编码）**<br>`Color-Independent Signifiers` | Android: Icon + Label + Wash<br>iOS: Differentiate Without Color | 颜色之外还有文字 |
| 右下 | **悬浮操作按钮**<br>`FAB (Floating Action Button)` | Android: FloatingActionButton / ExtendedFloatingActionButton<br>iOS: Floating Pill / Toolbar Primary Button | 「+」新建日程 |

<a id="g-photos"></a>

### 相册图库

- **代表软件**：Google 相册 · Apple 相册 · 小米相册
- **结构要点**：大量缩略图网格 + 全屏看图。看图时界面要让位给照片。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 网格 | **缩略图**<br>`Thumbnail` | Android: Image (ContentScale.Crop, 256px decode)<br>iOS: Thumbnail Image (.scaledToFill) | 照片方格 |
| 分组 | **吸顶分组标题**<br>`Sticky Header` | Android: LazyColumn stickyHeader<br>iOS: LazyVStack pinnedViews: [.sectionHeaders] | 按日期分组吸顶 |
| 长列表 | **虚拟列表（按需渲染）**<br>`Virtualized List / Lazy List` | Android: LazyColumn / LazyRow<br>iOS: List / LazyVStack | 上万张照片按需渲染 |
| 多选后 | **批量操作栏**<br>`Bulk / Contextual Action Bar` | Android: Contextual Action Bar (CAB)<br>iOS: Edit Mode Bottom Bar | 分享、删除、加入相册 |
| 看大图底部 | **底部应用栏（操作栏）**<br>`Bottom App Bar` | Android: BottomAppBar<br>iOS: Bottom Toolbar | 分享、编辑、收藏、删除 |
| 删除 | **操作选择抽屉**<br>`Action Sheet / Choice Sheet` | Android: ModalBottomSheet Option List<br>iOS: .confirmationDialog (Action Sheet) | 红色「删除照片」+ 取消 |
| 删除后 | **可撤销操作条**<br>`Undo Snackbar` | Android: Snackbar(actionLabel = '撤销')<br>iOS: Undo Banner / Toast | 「已移到回收站 · 撤消」 |
| 看大图 | **异形屏挖孔区**<br>`Display Cutout` | Android: WindowInsets.displayCutout<br>iOS: Dynamic Island / Notch Safe Area | 照片可以画进挖孔区 |

<a id="g-ai-mobile"></a>

### AI 对话

- **代表软件**：豆包 · ChatGPT · DeepSeek · Gemini
- **结构要点**：看起来像聊天，难点是流式输出时的滚动、键盘和思考态。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **顶部应用栏 / 顶栏**<br>`Top App Bar` | Android: TopAppBar / CenterAlignedTopAppBar<br>iOS: Navigation Bar | 左「历史」，中间模型名，右「新对话」 |
| 首次进入 | **欢迎卡 / 零状态引导**<br>`Welcome / Zero-State Card` | Android: Welcome Card + Prompt Chips<br>iOS: Getting Started Card | 问候语 + 建议问句 |
| 建议 | **操作/建议芯片**<br>`Assist Chip / Suggestion Chip` | Android: AssistChip / SuggestionChip<br>iOS: Quick Action Pill | 点一下就发送的问句胶囊 |
| 回答前 | **流式等待胶囊 / 思考态**<br>`Thinking / Streaming Indicator` | Android: Pill Indicator inside Bubble<br>iOS: Streaming Pulse Pill | 「思考中… / 已思考 n 秒」 |
| 回答 | **对话气泡**<br>`Chat Bubble / Message Turn` | Android: Surface(RoundedCornerShape(16.dp))<br>iOS: Message Bubble | 用户气泡 + AI 正文 |
| 回答里 | **代码块（带复制）**<br>`Code Block` | Android: HorizontalScroll Monospace Surface<br>iOS: Monospaced Scrollable Box | 带复制按钮的代码 |
| 滚动 | **程序滚动与手势拖拽分离**<br>`Programmatic Scroll vs User Drag` | Android: collectIsDraggedAsState() (非 isScrollInProgress)<br>iOS: DragGesture / scrollDismissesKeyboard(.interactively) | 自动跟随与手动上滑分开 |
| 底部 | **软键盘插入区**<br>`IME Inset` | Android: WindowInsets.ime / imePadding()<br>iOS: Keyboard Safe Area | 输入框贴着键盘 |
| 发送后 | **软键盘收起时机**<br>`Keyboard Dismissal` | Android: LocalSoftwareKeyboardController + clearFocus<br>iOS: scrollDismissesKeyboard / focusState = false | 何时收起键盘 |

<a id="g-health"></a>

### 健康运动

- **代表软件**：Apple 健康 · Keep · Strava · 华为运动健康
- **结构要点**：数据卡片仪表盘 + 图表详情，数字是主角。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 首页 | **指标卡 / 数据概览卡**<br>`Stat Card / KPI Card` | Android: ElevatedCard / Surface<br>iOS: Summary Card | 步数、心率、睡眠摘要卡 |
| 数字 | **等宽数字**<br>`Tabular Numerals (tnum)` | Android: fontFeatureSettings = 'tnum'<br>iOS: .monospacedDigit() | 数值等宽 |
| 数字 | **字阶体系**<br>`Type Scale` | Android: M3 Typography (Headline / Title / Body / Label)<br>iOS: Dynamic Type Styles (Large Title / Body / Caption) | 大号数值 + 小号单位 |
| 详情页 | **分段控制器**<br>`Segmented Button / Segmented Control` | Android: SingleChoiceSegmentedButtonRow<br>iOS: Segmented Control (Picker .segmented) | 日、周、月、年 |
| 卡片排序 | **列表排序与优先级分组**<br>`Priority Banding / Sorting` | Android: Sectioned Lists (by urgency)<br>iOS: Grouped Sections | 固定常看的指标 |
| 层级 | **视觉层级 / 信息密度**<br>`Visual Hierarchy / Information Density` | Android: M3 Emphasis Tokens<br>iOS: HIG Clarity & Hierarchy | 数值 > 名称 > 时间 |
| 间隔 | **留白 / 呼吸感**<br>`Whitespace / Negative Space` | Android: Spacer / ContentPadding<br>iOS: Margins & Breathing Room | 卡片之间留白 |

<a id="web"></a>

## 二、Web 端软件（10 类）

<a id="g-saas-admin"></a>

### SaaS 管理后台

- **代表软件**：Stripe 控制台 · Shopify 后台 · Ant Design Pro
- **结构要点**：侧栏 + 面包屑 + 筛选工具条 + 数据表格 + 右侧抽屉，是后台的标准骨架。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Web: Sidebar Navigation | 一级菜单：首页、订单、客户、设置 |
| 顶部 | **面包屑导航**<br>`Breadcrumb` | Web: Breadcrumb Trail (aria-label='breadcrumb') | 首页 / 订单 / 订单详情 |
| 首页 | **指标卡 / 数据概览卡**<br>`Stat Card / KPI Card` | Web: KPI / Metric Card | 收入、订单数指标卡 |
| 表格上方 | **表格筛选与工具条**<br>`Table Filter Toolbar` | Web: Data Table Toolbar | 搜索、状态筛选、导出 |
| 主体 | **数据表格**<br>`Data Table / Data Grid` | Web: Data Table (TanStack / ARIA grid) | 订单表格 |
| 多选后 | **批量操作栏**<br>`Bulk / Contextual Action Bar` | Web: Selection Toolbar / Bulk Actions | 批量退款、导出 |
| 点一行 | **右侧滑出抽屉**<br>`Slide-over Drawer / Sheet` | Web: Slide-over / Right Drawer | 右侧订单详情抽屉 |
| 表格底部 | **分页器**<br>`Pagination` | Web: Pagination Controls | 页码和每页条数 |
| 操作后 | **轻提示 / 悬浮胶囊通知**<br>`Snackbar / Toast` | Web: Toast Notification Stack | 「已保存」提示 |

<a id="g-pm"></a>

### 项目协作

- **代表软件**：Linear · Jira · Asana · 飞书项目
- **结构要点**：同一批数据有列表、看板、时间线多种视图，键盘操作很重要。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Web: Sidebar Navigation | 团队、项目、视图 |
| 顶部 | **视图切换器（列表/看板/日历）**<br>`View Switcher` | Web: View Toggle Group | 列表 / 看板 / 时间线 |
| 全局 | **命令面板（⌘K）**<br>`Command Palette` | Web: Command Menu (cmdk / ⌘K) | ⌘K 搜索和执行命令 |
| 工具条 | **表格筛选与工具条**<br>`Table Filter Toolbar` | Web: Data Table Toolbar | 筛选、分组、排序 |
| 看板 | **拖放与投放指示线**<br>`Drag and Drop / Drop Indicator` | Web: HTML5 DnD / dnd-kit | 拖动卡片改状态 |
| 拖动 | **乐观更新**<br>`Optimistic UI` | Web: Optimistic Mutation (React Query) | 拖完立即生效 |
| 卡片 | **徽章 / 状态标签 / 图例胶囊**<br>`Badge / Status Tag / Pill Legend` | Web: Badge / Status Pill | 优先级、状态标签 |
| 点卡片 | **右侧滑出抽屉**<br>`Slide-over Drawer / Sheet` | Web: Slide-over / Right Drawer | 右侧议题详情 |
| 菜单项 | **按键徽标（⌘K）**<br>`Keycap / Shortcut Badge (<kbd>)` | Web: <kbd> Element | 右侧快捷键提示 |

<a id="g-ai-web"></a>

### AI 对话网页

- **代表软件**：ChatGPT · Claude · Gemini · DeepSeek
- **结构要点**：左侧历史 + 中间对话流 + 底部输入框。宽屏时正文要限宽。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Web: Sidebar Navigation | 历史对话，可整栏收起 |
| 左上 | **图标按钮**<br>`Icon Button` | Web: Icon Button (aria-label 必写) | 新对话按钮 |
| 首次 | **欢迎卡 / 零状态引导**<br>`Welcome / Zero-State Card` | Web: Onboarding Zero State | 问候语和能力入口 |
| 回答前 | **流式等待胶囊 / 思考态**<br>`Thinking / Streaming Indicator` | Web: Thinking Disclosure Pill | 思考中、已思考 n 秒 |
| 回答 | **代码块（带复制）**<br>`Code Block` | Web: <pre><code> + Copy Button | 带语言名和复制按钮的代码 |
| 回答 | **提示条 / 引用高亮块**<br>`Callout / Admonition / Quote Block` | Web: GitHub Alert / Notion Callout | 注意事项提示块 |
| 悬停消息 | **悬停显隐操作（Hover Actions）**<br>`Hover Reveal Actions` | Web: group-hover:opacity-100 | 复制、重试、点赞 |
| 上滑后 | **一键回顶 / 回今天**<br>`Scroll to Top / Jump to Today` | Web: Back to Top Floating Button | 「回到底部」按钮（反向同类） |
| 底部 | **文本输入框**<br>`Text Field` | Web: Input / Textarea | 多行自动增高的输入框 |

<a id="g-docs"></a>

### 文档网站

- **代表软件**：MDN · Stripe 文档 · OpenAI 文档 · Tailwind 文档
- **结构要点**：三栏阅读：左目录、中正文、右本页目录。搜索要随时可达。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **吸顶导航栏**<br>`Sticky Top Navbar` | Web: Sticky Header (<nav>) | 产品导航和搜索吸顶 |
| 搜索框 | **按键徽标（⌘K）**<br>`Keycap / Shortcut Badge (<kbd>)` | Web: <kbd> Element | 右侧「/」或「⌘K」 |
| 左侧 | **树形目录**<br>`Tree View` | Web: Treeview (role='tree') | 可展开的文档目录 |
| 右侧 | **页内目录 / 锚点导航**<br>`On-page Table of Contents (TOC)` | Web: Sticky Outline Rail | 本页目录，滚动高亮 |
| 正文 | **代码块（带复制）**<br>`Code Block` | Web: <pre><code> + Copy Button | 多语言示例代码 |
| 正文 | **提示条 / 引用高亮块**<br>`Callout / Admonition / Quote Block` | Web: GitHub Alert / Notion Callout | 注意、警告提示 |
| 窄屏 | **窄屏折叠菜单（汉堡）**<br>`Mobile Hamburger Menu` | Web: Responsive Nav Drawer | 目录收进汉堡菜单 |
| 正文 | **行高与基线对齐**<br>`Line Height / Baseline Alignment` | Web: line-height: 1.5 | 大行高便于长读 |

<a id="g-mail-web"></a>

### 邮箱

- **代表软件**：Gmail · Outlook 网页版 · QQ 邮箱
- **结构要点**：侧栏文件夹 + 邮件列表 + 阅读窗格，批量操作和快捷键是效率核心。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Web: Sidebar Navigation | 收件箱、已发送、标签 |
| 左上 | **悬浮操作按钮**<br>`FAB (Floating Action Button)` | Web: Sticky Floating Action | 「写邮件」按钮 |
| 列表 | **列表项 / 分组行**<br>`List Item / List Row` | Web: List Row / Media Object | 发件人、主题、摘要、时间 |
| 列表 | **复选框 / 单选框**<br>`Checkbox / Radio Button` | Web: Checkbox / Radio Group | 左侧勾选框 |
| 多选后 | **批量操作栏**<br>`Bulk / Contextual Action Bar` | Web: Selection Toolbar / Bulk Actions | 归档、删除、标签 |
| 阅读 | **主从视图**<br>`Master-Detail / List-Detail` | Web: List-Detail Layout | 列表与正文并排 |
| 归档后 | **可撤销操作条**<br>`Undo Snackbar` | Web: Toast with Undo Action | 「撤消」 |
| 键盘 | **键盘快捷键**<br>`Keyboard Shortcuts / Accelerators` | Web: keydown Handler | J/K 切换、E 归档 |

<a id="g-ecommerce-web"></a>

### 电商网站

- **代表软件**：Amazon · 淘宝网页版 · 京东网页版
- **结构要点**：左侧筛选 + 商品网格 + 顶部大搜索，结果数量多时分页或无限滚动。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **搜索框**<br>`Search Bar` | Web: Search Input (type='search') | 大号搜索框 |
| 搜索框 | **可搜索下拉框**<br>`Combobox / Autocomplete` | Web: Combobox (role='combobox') | 输入时下拉建议词 |
| 左侧 | **复选框 / 单选框**<br>`Checkbox / Radio Button` | Web: Checkbox / Radio Group | 品牌、价格区间勾选 |
| 已选条件 | **输入标签芯片**<br>`Input Chip` | Web: Tag / Removable Pill | 可点 × 删除的条件标签 |
| 主体 | **网格与弹性布局**<br>`CSS Grid & Flexbox` | Web: display: grid / flex; gap | 商品网格 |
| 商品 | **缩略图**<br>`Thumbnail` | Web: object-cover Thumbnail | 商品图 |
| 底部 | **分页器**<br>`Pagination` | Web: Pagination Controls | 结果翻页 |
| 筛选 | **数量回显（克制原则）**<br>`Count Indicator Restraint` | Web: Facet Count | 已选条件数量 |

<a id="g-landing"></a>

### 官网落地页

- **代表软件**：Apple 官网 · Stripe 官网 · Vercel 官网
- **结构要点**：一屏一个信息，大标题 + 一个主按钮，大量留白。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **吸顶导航栏**<br>`Sticky Top Navbar` | Web: Sticky Header (<nav>) | 半透明全局导航 |
| 首屏 | **视觉层级 / 信息密度**<br>`Visual Hierarchy / Information Density` | Web: Visual Hierarchy | 一个主标题 + 一个主按钮 |
| 按钮 | **按钮层级（主/次/描边/文字）**<br>`Button Hierarchy (Filled / Tonal / Outlined / Text)` | Web: Primary / Secondary / Outline / Ghost | 主按钮实心、次按钮描边 |
| 区块之间 | **留白 / 呼吸感**<br>`Whitespace / Negative Space` | Web: Whitespace / Section Gap | 大段留白 |
| 功能区 | **卡片**<br>`Card` | Web: Card Container | 功能卡片网格 |
| 定价 | **单选卡片网格**<br>`Selectable Card Grid` | Web: Radio Card Group | 套餐三选一卡片 |
| 底部 | **折叠面板 / 手风琴**<br>`Accordion / Collapsible / Disclosure` | Web: Accordion (<details>/<summary>) | 常见问题折叠 |
| 窄屏 | **窄屏折叠菜单（汉堡）**<br>`Mobile Hamburger Menu` | Web: Responsive Nav Drawer | 汉堡菜单 |

<a id="g-cloud-console"></a>

### 云控制台 / 监控

- **代表软件**：AWS 控制台 · Grafana · Vercel · Supabase
- **结构要点**：资源列表 + 指标面板 + 日志，信息密度高，状态色要清楚。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **全局右侧工具组**<br>`Global Utility Cluster` | Web: Header Right Utilities | 区域切换、通知、账号 |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Web: Sidebar Navigation | 服务分类 |
| 列表 | **数据表格**<br>`Data Table / Data Grid` | Web: Data Table (TanStack / ARIA grid) | 实例、部署列表 |
| 状态 | **徽章 / 状态标签 / 图例胶囊**<br>`Badge / Status Tag / Pill Legend` | Web: Badge / Status Pill | 运行中、已停止、错误 |
| 监控 | **指标卡 / 数据概览卡**<br>`Stat Card / KPI Card` | Web: KPI / Metric Card | 请求数、错误率、延迟 |
| 日志 | **虚拟列表（按需渲染）**<br>`Virtualized List / Lazy List` | Web: Virtual Scrolling (react-virtual) | 海量日志行按需渲染 |
| 提示 | **页内横幅 / 信息条**<br>`Banner / InfoBar` | Web: Alert Banner | 计费或故障横幅 |
| 操作 | **通知堆叠栈**<br>`Toast Stack` | Web: Sonner / Toast Stack | 多条操作结果堆叠 |

<a id="g-design-web"></a>

### 在线设计 / 白板

- **代表软件**：Figma · Canva · Miro · 即时设计
- **结构要点**：画布是主舞台，左图层、右属性、顶工具，多人协作头像在右上。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **工具栏 / 命令栏**<br>`Toolbar / Command Bar` | Web: Action Toolbar | 移动、框选、文字、形状工具 |
| 左侧 | **树形目录**<br>`Tree View` | Web: Treeview (role='tree') | 图层列表 |
| 右侧 | **属性检查器面板**<br>`Inspector Panel` | Web: Properties Panel / Right Sidebar | 尺寸、颜色、字体属性 |
| 颜色 | **浮层气泡 / 弹出面板**<br>`Popover / Flyout` | Web: Popover / HoverCard | 拾色器浮层 |
| 选中对象 | **选中浮动工具条**<br>`Floating Selection Toolbar` | Web: Bubble Menu (Tiptap / Notion) | 画布上的上下文工具条 |
| 右上 | **头像与头像叠放组**<br>`Avatar / Avatar Stack` | Web: Avatar Group (-space-x-2) | 正在协作的成员 |
| 面板边缘 | **分栏拖拽手柄**<br>`Resize Sash / Splitter` | Web: col-resize Handle | 拖动改面板宽度 |
| 首次 | **引导气泡 / 新功能提示**<br>`TeachingTip / Coachmark` | Web: Onboarding Tour Tooltip | 新功能指向提示 |

<a id="g-notes-web"></a>

### 笔记知识库

- **代表软件**：Notion · 飞书文档 · 语雀 · Obsidian Publish
- **结构要点**：页面树 + 块编辑器，悬停才出现操作，选中文字浮出格式条。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **树形目录**<br>`Tree View` | Web: Treeview (role='tree') | 页面树 |
| 顶部 | **面包屑导航**<br>`Breadcrumb` | Web: Breadcrumb Trail (aria-label='breadcrumb') | 工作区 / 项目 / 页面 |
| 标题 | **行内编辑**<br>`Inline Edit` | Web: Click-to-Edit Field | 点标题直接改 |
| 块左侧 | **悬停显隐操作（Hover Actions）**<br>`Hover Reveal Actions` | Web: group-hover:opacity-100 | 悬停出现 ⋮⋮ 拖动手柄 |
| 选中文字 | **选中浮动工具条**<br>`Floating Selection Toolbar` | Web: Bubble Menu (Tiptap / Notion) | 加粗、链接、评论 |
| 块 | **提示条 / 引用高亮块**<br>`Callout / Admonition / Quote Block` | Web: GitHub Alert / Notion Callout | 彩色提示块 |
| 数据库 | **视图切换器（列表/看板/日历）**<br>`View Switcher` | Web: View Toggle Group | 表格 / 看板 / 日历 |
| 右上 | **全局右侧工具组**<br>`Global Utility Cluster` | Web: Header Right Utilities | 分享、评论、⋯ |

<a id="desktop"></a>

## 三、桌面端软件（8 类）

<a id="g-ide"></a>

### 代码编辑器 / IDE

- **代表软件**：VS Code · Cursor · Xcode · JetBrains
- **结构要点**：活动栏 + 文件树 + 可分屏编辑器 + 底部面板 + 状态栏，五块都可拖、可收。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 最左 | **活动栏**<br>`Activity Bar` | Desktop: VS Code Activity Bar / Slim Icon Rail | 资源管理器、搜索、Git、扩展 |
| 左侧 | **树形目录**<br>`Tree View` | Desktop: TreeView / NSOutlineView | 文件树 |
| 中间 | **选项卡 / 标签栏**<br>`Tabs / Tab Bar` | Desktop: macOS: Tab Group · Windows: TabList (原 Pivot) | 打开的文件标签 |
| 中间 | **分栏视图 / 可拖分割栏**<br>`Split View / Split Pane` | Desktop: macOS: NSSplitView · Windows: SplitView / GridSplitter | 左右分屏编辑 |
| 全局 | **命令面板（⌘K）**<br>`Command Palette` | Desktop: Command Palette (Ctrl/Cmd+Shift+P) | Ctrl+Shift+P |
| 底部 | **底部终端/诊断面板**<br>`Bottom Panel / Output Drawer` | Desktop: Panel (Terminal / Problems / Output) | 终端、问题、输出 |
| 最底 | **底部状态栏**<br>`Status Bar (App)` | Desktop: macOS: Bottom Bar / Path Bar · Windows: StatusBar | 分支、错误数、行列号 |
| 标签 | **未保存离开拦截**<br>`Unsaved Changes Guard` | Desktop: Close Confirmation Sheet | 未保存文件的圆点 |
| 右下 | **通知堆叠栈**<br>`Toast Stack` | Desktop: Notification Stack | 通知堆叠 |

<a id="g-office"></a>

### 办公文档

- **代表软件**：Microsoft Word · Excel · WPS · Pages
- **结构要点**：功能区（Ribbon）承载大量命令，文档居中，状态栏显示统计。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **窗口标题栏**<br>`Title Bar` | Desktop: macOS: Window Title Bar (Traffic Lights) · Windows: TitleBar (Caption Controls) | 文件名 + 窗口按钮 |
| 标题下 | **选项卡 / 标签栏**<br>`Tabs / Tab Bar` | Desktop: macOS: Tab Group · Windows: TabList (原 Pivot) | 开始、插入、布局、审阅 |
| 功能区 | **工具栏 / 命令栏**<br>`Toolbar / Command Bar` | Desktop: macOS: Toolbar · Windows: CommandBar | Ribbon 命令分组 |
| 中间 | **主内容区 / 主舞台**<br>`Main Content / Content Stage` | Desktop: Main Stage / Content Pane | 文档页面或工作表 |
| Excel | **冻结列**<br>`Sticky / Frozen Column` | Desktop: DataGrid FrozenColumnCount | 冻结首行首列 |
| Excel | **行内编辑**<br>`Inline Edit` | Desktop: Inline Rename (F2 / Return) | 单元格直接输入 |
| 受保护 | **页内横幅 / 信息条**<br>`Banner / InfoBar` | Desktop: Windows: InfoBar · macOS: Inline Banner | 黄色「启用编辑」消息栏 |
| 底部 | **底部状态栏**<br>`Status Bar (App)` | Desktop: macOS: Bottom Bar / Path Bar · Windows: StatusBar | 页数、字数、缩放 |
| 关闭时 | **未保存离开拦截**<br>`Unsaved Changes Guard` | Desktop: Close Confirmation Sheet | 「是否保存更改」 |

<a id="g-file-manager"></a>

### 文件管理

- **代表软件**：Finder · Windows 文件资源管理器 · Total Commander
- **结构要点**：侧栏位置 + 主区文件 + 路径栏，视图可切换，右键菜单是主要操作入口。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Desktop: macOS: Sidebar · Windows: NavigationView | 个人收藏、云盘、设备 |
| 顶部 | **工具栏 / 命令栏**<br>`Toolbar / Command Bar` | Desktop: macOS: Toolbar · Windows: CommandBar | 新建、复制、排序 |
| 顶部 | **视图切换器（列表/看板/日历）**<br>`View Switcher` | Desktop: View Mode Switcher | 图标 / 列表 / 分栏 / 画廊 |
| 主体 | **树形目录**<br>`Tree View` | Desktop: TreeView / NSOutlineView | 列表视图可展开文件夹 |
| 路径 | **面包屑导航**<br>`Breadcrumb` | Desktop: macOS: Path Bar · Windows: BreadcrumbBar | 可点击的路径 |
| 右键 | **下拉菜单 / 右键菜单**<br>`Dropdown Menu / Context Menu` | Desktop: MenuFlyout / ContextMenu | 打开、重命名、删除 |
| 空格 | **悬浮对比/预览窗格**<br>`Quick Look / Preview Pane` | Desktop: macOS: Quick Look (Space) · Windows: Preview Pane | 快速查看预览 |
| 底部 | **底部状态栏**<br>`Status Bar (App)` | Desktop: macOS: Bottom Bar / Path Bar · Windows: StatusBar | 项目数和剩余空间 |

<a id="g-creative"></a>

### 图像 / 视频创作

- **代表软件**：Photoshop · Premiere Pro · 剪映专业版 · Final Cut Pro · DaVinci Resolve
- **结构要点**：左工具、中画布或预览、右属性、底时间线，深色界面让作品更突出。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **菜单栏**<br>`Menu Bar` | Desktop: macOS: Global Menu Bar · Windows: MenuBar | 文件、编辑、图像、图层 |
| 左侧 | **工具栏 / 命令栏**<br>`Toolbar / Command Bar` | Desktop: macOS: Toolbar · Windows: CommandBar | 竖排工具：移动、选框、画笔 |
| 中间 | **主内容区 / 主舞台**<br>`Main Content / Content Stage` | Desktop: Main Stage / Content Pane | 画布或视频预览 |
| 右侧 | **属性检查器面板**<br>`Inspector Panel` | Desktop: macOS: Inspector · Windows: Properties Pane | 图层、调整、属性面板 |
| 底部 | **底部终端/诊断面板**<br>`Bottom Panel / Output Drawer` | Desktop: Panel (Terminal / Problems / Output) | 时间线轨道 |
| 时间线 | **拖放与投放指示线**<br>`Drag and Drop / Drop Indicator` | Desktop: Drag-and-Drop Ghost | 拖动素材上轨 |
| 参数 | **滑块**<br>`Slider / Range Slider` | Desktop: Slider | 不透明度、音量滑块 |
| 整体 | **深色模式适配**<br>`Dark Mode / Dark Theme` | Desktop: System Theme Sync | 深灰界面 |
| 导出 | **进度指示器（转圈/进度条）**<br>`Progress Indicator / Spinner` | Desktop: ProgressRing / ProgressBar | 渲染进度条 |

<a id="g-3d"></a>

### 3D / 工程软件

- **代表软件**：Blender · AutoCAD · Unity · Unreal Engine
- **结构要点**：视口是主舞台，大纲树 + 属性面板 + 资源浏览器，四周面板可自由停靠。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 中间 | **主内容区 / 主舞台**<br>`Main Content / Content Stage` | Desktop: Main Stage / Content Pane | 3D 视口 |
| 右上 | **树形目录**<br>`Tree View` | Desktop: TreeView / NSOutlineView | 场景大纲（Outliner / Hierarchy） |
| 右下 | **属性检查器面板**<br>`Inspector Panel` | Desktop: macOS: Inspector · Windows: Properties Pane | 物体属性 |
| 底部 | **底部终端/诊断面板**<br>`Bottom Panel / Output Drawer` | Desktop: Panel (Terminal / Problems / Output) | 资源浏览器或时间线 |
| 面板之间 | **分栏拖拽手柄**<br>`Resize Sash / Splitter` | Desktop: GridSplitter / NSSplitView Divider | 拖动改大小 |
| 顶部 | **工具栏 / 命令栏**<br>`Toolbar / Command Bar` | Desktop: macOS: Toolbar · Windows: CommandBar | 变换工具、播放按钮 |
| 快捷键 | **键盘快捷键**<br>`Keyboard Shortcuts / Accelerators` | Desktop: Menu KeyEquivalent / KeyboardAccelerator | G 移动、R 旋转、S 缩放 |
| 数值 | **行内编辑**<br>`Inline Edit` | Desktop: Inline Rename (F2 / Return) | 属性框直接拖动或输入 |

<a id="g-chat-desktop"></a>

### 桌面通讯协作

- **代表软件**：Slack · Microsoft Teams · 飞书 · 企业微信桌面版
- **结构要点**：导航轨 + 频道列表 + 消息流 + 可选的右侧线程，悬停显示消息操作。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 最左 | **侧边导航轨**<br>`Navigation Rail` | Desktop: Compact NavigationView / Activity Bar | 工作区或应用切换 |
| 左侧 | **侧边栏（可折叠）**<br>`Collapsible Sidebar` | Desktop: macOS: Sidebar · Windows: NavigationView | 频道与私信 |
| 频道名 | **徽章 / 状态标签 / 图例胶囊**<br>`Badge / Status Tag / Pill Legend` | Desktop: InfoBadge / Tag | 未读数 |
| 中间 | **虚拟列表（按需渲染）**<br>`Virtualized List / Lazy List` | Desktop: UI Virtualization (ListView) | 长消息流 |
| 悬停消息 | **悬停显隐操作（Hover Actions）**<br>`Hover Reveal Actions` | Desktop: PointerOver VisualState | 表情、回复、⋯ |
| 右侧 | **右侧滑出抽屉**<br>`Slide-over Drawer / Sheet` | Desktop: Overlay Inspector Pane | 线程回复面板 |
| 底部 | **文本输入框**<br>`Text Field` | Desktop: TextBox / NSTextField | 消息输入框 |
| 输入框 | **草稿跨页留存（状态生存期）**<br>`State Hoisting / Draft Persistence` | Desktop: ViewModel / Document State | 切频道保留草稿 |
| 顶部 | **标题栏可拖动空白区**<br>`Drag Region` | Desktop: TitleBar Drag Region | 标题栏拖动区 |

<a id="g-system-settings"></a>

### 系统设置

- **代表软件**：macOS 系统设置 · Windows 11 设置
- **结构要点**：左侧分类导航 + 右侧分组列表，和手机设置同一套逻辑，只是变成两栏。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 左上 | **搜索框**<br>`Search Bar` | Desktop: SearchBox / AutoSuggestBox | 搜索设置 |
| 左侧 | **侧边抽屉导航**<br>`Navigation Drawer` | Desktop: NavigationView Pane | 系统、蓝牙、个性化（Windows NavigationView） |
| 结构 | **主从视图**<br>`Master-Detail / List-Detail` | Desktop: List-Detail Pattern | 左分类、右详情 |
| 右侧 | **卡片**<br>`Card` | Desktop: Card / Content Tile | 分组卡片 |
| 行 | **开关**<br>`Switch / Toggle` | Desktop: ToggleSwitch (WinUI) / NSSwitch | 开关 |
| 行 | **带右箭头的文字链接**<br>`Text Action with Chevron` | Desktop: HyperlinkButton / Disclosure Row | 进入下一级 |
| 材质 | **毛玻璃 / 材质透底**<br>`Vibrancy / Acrylic / Mica / Glassmorphism` | Desktop: macOS: Vibrancy · Windows: Mica / Acrylic | Mica / 侧栏半透明 |
| 键盘 | **键盘焦点环**<br>`Focus Ring (:focus-visible)` | Desktop: FocusVisual | Tab 导航焦点框 |

<a id="g-browser"></a>

### 浏览器

- **代表软件**：Chrome · Edge · Safari · Arc
- **结构要点**：标签页画在标题栏里，地址栏兼任搜索框，内容区完全交给网页。

| 屏幕位置 | 专业名词（中 / 英） | 平台官方叫法 | 在该软件里的具体位置 |
| --- | --- | --- | --- |
| 顶部 | **选项卡 / 标签栏**<br>`Tabs / Tab Bar` | Desktop: macOS: Tab Group · Windows: TabList (原 Pivot) | 标签页 |
| 标签旁 | **标题栏可拖动空白区**<br>`Drag Region` | Desktop: TitleBar Drag Region | 可拖动窗口的空白 |
| 地址栏 | **可搜索下拉框**<br>`Combobox / Autocomplete` | Desktop: AutoSuggestBox / Editable ComboBox | 输入网址或搜索，带建议 |
| 地址栏左 | **返回按钮 / 返回栈**<br>`Back Button / Up Navigation` | Desktop: Back / Forward Chevrons | 后退、前进、刷新 |
| 右上 | **溢出菜单（⋯）**<br>`Overflow Menu` | Desktop: SecondaryCommands (...) | ⋮ 菜单 |
| 加载 | **进度指示器（转圈/进度条）**<br>`Progress Indicator / Spinner` | Desktop: ProgressRing / ProgressBar | 地址栏加载进度 |
| 开发者 | **底部终端/诊断面板**<br>`Bottom Panel / Output Drawer` | Desktop: Panel (Terminal / Problems / Output) | DevTools 停靠底部 |
| 断网 | **错误态 / 降级提示**<br>`Error State / Inline Validation` | Desktop: Error InfoBar | 无法访问此网站 |

---

返回：[使用说明](README.md) · [精简实战版](quick-guide.md) · [百科全书大全版](encyclopedia.md) · [交互式可视化手册](index.html) · [一页总览图](overview.html)
