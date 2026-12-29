/**
 * v2 交互升级版专用的活组件演示库与 Do / Don't 避坑对照库
 * - 零外网依赖，仅使用 CSS 自定义属性，兼容浅色 / 深色主题与单文件预览
 * - 挂载到 window.UI_GLOSSARY_DEMOS = { live, doDont }
 */
window.UI_GLOSSARY_DEMOS = {
  // 30 个高频核心交互控件：支持变体一键切换 + 实时联动 Vibe Coding Prompt + 原地真实交互
  live: {
    "chat-bubble": {
      interactive: true,
      variants: [
        {
          id: "symmetric",
          label: "对称圆角（现代 AI）",
          html: `<div class="dm-chat"><div class="dm-msg dm-ai"><span class="dm-av">期</span><div class="dm-bub dm-bub-ai"><span class="dm-think">已思考 2 秒</span><div>明天到期 <b>2 件</b>，今晚 21:00 下架。</div></div></div><div class="dm-msg dm-me"><div class="dm-bub dm-bub-me">帮我把酵母面包先标出来</div></div></div>`,
          prompt: "用户与 AI 气泡统一使用四角对称 16dp 圆角（RoundedCornerShape(16.dp)），内边距 14dp×10dp，无尖尾；AI 气泡左对齐浅卡片底并把思考折叠条内嵌在气泡顶部，用户气泡右对齐主色填充。",
        },
        {
          id: "tailed",
          label: "带尖尾（iMessage/微信）",
          html: `<div class="dm-chat"><div class="dm-msg dm-ai"><span class="dm-av">期</span><div class="dm-bub dm-bub-ai dm-tail-l">收到，已把明天到期的 2 批置顶。</div></div><div class="dm-msg dm-me"><div class="dm-bub dm-bub-me dm-tail-r">好的，谢啦</div></div></div>`,
          prompt: "参考 iMessage / 微信：气泡使用 18dp 主圆角 + 发送方向底角 4dp 小圆角形成轻微收尾；同侧连续消息只保留最后一条的收尾角，消息间距 4dp、换人间距 12dp。",
        },
        {
          id: "stream",
          label: "无气泡流式（ChatGPT）",
          html: `<div class="dm-chat"><div class="dm-msg dm-me"><div class="dm-bub dm-bub-me dm-bub-soft">盘点一下今天要处理的货</div></div><div class="dm-msg dm-ai"><span class="dm-av">期</span><div class="dm-stream"><div class="dm-think">已思考 1 秒</div><div><b>今晚下架</b>：桃李酵母面包 1 个、巧乐角面包 1 个。</div></div></div></div>`,
          prompt: "参考 ChatGPT / Claude：用户提问保留右对齐软底胶囊气泡（最大宽 78%），AI 长回答取消外层气泡边框、直接以干净正文流铺开，最大阅读宽 720px，思考过程用气泡上方轻量折叠条承载。",
        },
      ],
    },
    "button-hierarchy": {
      interactive: true,
      variants: [
        {
          id: "group",
          label: "四级层级对照",
          html: `<div class="dm-row"><button type="button" class="dm-btn dm-btn-p">主按钮</button><button type="button" class="dm-btn dm-btn-s">次按钮</button><button type="button" class="dm-btn dm-btn-o">描边</button><button type="button" class="dm-btn dm-btn-t">文字</button></div>`,
          prompt: "保持一屏只有一个实心主按钮（Primary）；辅助操作依次降级为浅底次按钮（Tonal）、细描边按钮（Outlined）和文字按钮（Text），全部最小高度 40–44dp、横向内边距 16dp。",
        },
        {
          id: "danger",
          label: "危险确认组",
          html: `<div class="dm-row"><button type="button" class="dm-btn dm-btn-s">取消</button><button type="button" class="dm-btn dm-btn-d">删除照片</button></div>`,
          prompt: "破坏性操作按钮使用语义危险色（#C9352A / systemRed），文案必须写「动词 + 对象」（如「删除照片」），左侧配中性「取消」，不要两个都写「确定 / 取消」。",
        },
      ],
    },
    "segmented-control": {
      interactive: true,
      variants: [
        {
          id: "pill",
          label: "iOS 滑动胶囊",
          html: `<div class="dm-seg" data-dm-seg><button type="button" class="active">明细</button><button type="button">日历</button><button type="button">统计</button></div>`,
          prompt: "使用分段控制器（Segmented Control）：外轨道浅底圆角 10px、内边距 3px，选中项用纯白底 + 极轻投影高亮，字重切为 Bold 700；只用于在同一份数据上切换 2–4 种视图。",
        },
        {
          id: "outline",
          label: "M3 描边连体",
          html: `<div class="dm-seg dm-seg-m3" data-dm-seg><button type="button" class="active">✓ 日</button><button type="button">周</button><button type="button">月</button></div>`,
          prompt: "按 Material 3 SegmentedButton 实现：连体描边胶囊，选中段填充主色浅底（Tonal）并前置对勾图标，高度 36–40dp，边框 1dp。",
        },
      ],
    },
    "tabs": {
      interactive: true,
      variants: [
        {
          id: "underline",
          label: "下划线指示",
          html: `<div class="dm-tabs" data-dm-seg><button type="button" class="active">全部</button><button type="button">待处理</button><button type="button">已下架</button></div>`,
          prompt: "顶部选项卡（Tabs）使用 2dp 主色底部指示条对齐文字宽，未选中降为次级灰字，整行底部配 1dp 极细分割线，禁止做成厚重方块按钮。",
        },
        {
          id: "pill-tab",
          label: "轻量胶囊 Tab",
          html: `<div class="dm-tabs dm-tabs-pill" data-dm-seg><button type="button" class="active">全部</button><button type="button">Code</button><button type="button">Issues</button></div>`,
          prompt: "Web 导航 Tabs 使用轻量圆角胶囊底色标识当前页，悬停时给淡灰背景反馈，支持键盘左右箭头切换。",
        },
      ],
    },
    "filter-chip": {
      interactive: true,
      variants: [
        {
          id: "single",
          label: "可点击筛选条",
          html: `<div class="dm-row" data-dm-chips><button type="button" class="dm-chip active">全部</button><button type="button" class="dm-chip">烘焙面包</button><button type="button" class="dm-chip">饮品乳品</button><button type="button" class="dm-chip">零食</button></div>`,
          prompt: "筛选芯片（Filter Chip）高 30–32dp、全圆角胶囊、间距 6dp；选中态填充主色浅底 + 主色描边（或实心主色），单行横向滚动不换行叠成多排。",
        },
      ],
    },
    "switch-toggle": {
      interactive: true,
      variants: [
        {
          id: "std",
          label: "实时拨动开关",
          html: `<div class="dm-switch-row"><span>到期前 1 天强提醒</span><button type="button" class="dm-sw on" data-dm-sw aria-pressed="true"><i></i></button></div>`,
          prompt: "Switch 开关只用于「拨动即刻生效」的布尔设置，不要再加额外「保存」按钮；圆柄 20–24dp，开启态使用主题主色，整行点击热区至少 48dp。",
        },
      ],
    },
    "stepper": {
      interactive: true,
      variants: [
        {
          id: "capsule",
          label: "京东风格胶囊",
          html: `<div class="dm-stepper" data-dm-step><button type="button" data-d="-1" aria-label="减一">−</button><span data-v>1</span><button type="button" data-d="1" aria-label="加一">+</button></div>`,
          prompt: "数量步进器采用「− | 数量 | +」三段胶囊（高 32dp，圆角全满），中间数字开启 tabular-nums 等宽防抖动，左右按钮保持 ≥36dp 实际可点热区；数量为 1 时左按钮保持可点但提示下架或禁用。",
        },
        {
          id: "compact",
          label: "紧凑方形框",
          html: `<div class="dm-stepper dm-stepper-sq" data-dm-step><button type="button" data-d="-1" aria-label="减一">−</button><span data-v>3</span><button type="button" data-d="1" aria-label="加一">+</button></div>`,
          prompt: "桌面或表单内使用 6px 圆角方形步进器，细 1px 描边分隔「−」「数值」「+」，数值居中并支持键盘上下箭头微调。",
        },
      ],
    },
    "checkbox-radio": {
      interactive: true,
      variants: [
        {
          id: "both",
          label: "多选 vs 单选",
          html: `<div class="dm-stack"><label class="dm-check"><input type="checkbox" checked> 多选 Checkbox（可勾多项）</label><div class="dm-row"><label class="dm-check"><input type="radio" name="dmr" checked> 仅在架</label><label class="dm-check"><input type="radio" name="dmr"> 含已下架</label></div></div>`,
          prompt: "严格区分语义：多项可同时勾选使用方形 Checkbox，互斥多选一使用圆形 Radio；整行文字都绑定 label 点击区域，避免用户只点小小 16px 方框。",
        },
      ],
    },
    "slider": {
      interactive: true,
      variants: [
        {
          id: "std",
          label: "连续拖动滑块",
          html: `<div class="dm-slider-wrap" data-dm-slider><div class="dm-slider-top"><span>提醒音量</span><b data-sv>65%</b></div><input type="range" min="0" max="100" value="65"></div>`,
          prompt: "连续区间调节使用滑块（Slider），右侧用等宽数字实时回显当前值；轨道高 4–6px，滑块拇指直径 18–20px，移动端点按热区扩大到 44–48dp。",
        },
      ],
    },
    "search-bar": {
      interactive: true,
      variants: [
        {
          id: "compact",
          label: "紧凑胶囊（36dp）",
          html: `<div class="dm-search"><span>⌕</span><input type="text" placeholder="搜品名、条码或软件名…"><kbd>/</kbd></div>`,
          prompt: "搜索框高度压紧到 36–40dp（圆角全满胶囊或 10px），左侧放轻量放大镜图标，右侧放清空按钮或桌面快捷键「/」徽标，避免上下留白过厚挤占列表。",
        },
      ],
    },
    "text-field": {
      interactive: true,
      variants: [
        {
          id: "std",
          label: "默认 + 聚焦态",
          html: `<div class="dm-field"><label>商品名称</label><input type="text" value="桃李酵母面包"><small>支持简称或条码，留空将提示必填</small></div>`,
          prompt: "输入框由 4 部分组成：上方清晰 label、圆角 8–10px 输入框（聚焦高亮主色 1.5px 描边）、占位示例 placeholder、下方 12px 灰色格式提示 helper text。",
        },
      ],
    },
    "badge-pill": {
      interactive: true,
      variants: [
        {
          id: "wash",
          label: "浅底语义胶囊（推荐）",
          html: `<div class="dm-row"><span class="dm-badge dm-b-red">● 已过期</span><span class="dm-badge dm-b-amb">● 今天下架</span><span class="dm-badge dm-b-blu">● 提醒</span><span class="dm-badge dm-b-dot">99</span></div>`,
          prompt: "状态徽章统一使用「8–14% 同色系极浅底 + 同色高饱和圆点与深字」，圆角全满、高 20–24px、横向内边距 8px；未读计数角标使用高对比圆形红底等宽白字。",
        },
        {
          id: "solid",
          label: "高对比实心标签",
          html: `<div class="dm-row"><span class="dm-badge dm-b-red-s">已过期</span><span class="dm-badge dm-b-amb-s">到期</span><span class="dm-badge dm-b-blu-s">提醒</span></div>`,
          prompt: "仅在极需强调的告警场景使用实心高饱和状态标签，控制单屏出现数量不超过 3 处，避免满屏刺眼红黄块。",
        },
      ],
    },
    "snackbar-toast": {
      interactive: true,
      variants: [
        {
          id: "undo",
          label: "点击触发悬浮提示",
          html: `<div class="dm-row"><button type="button" class="dm-btn dm-btn-s" data-dm-toast="已下架「桃李酵母面包」 · 2 秒后消失">模拟下架提示</button><button type="button" class="dm-btn dm-btn-o" data-dm-toast="已撤销刚才的操作">模拟撤销提示</button></div>`,
          prompt: "操作完成后在底部浮出深色胶囊 Toast / Snackbar，2–3 秒自动消失、不占列表布局空间；连续触发时替换上一条并重置计时，关键删除动作附带「撤销」按钮。",
        },
      ],
    },
    "banner-infobar": {
      interactive: false,
      variants: [
        {
          id: "warn",
          label: "警告横幅",
          html: `<div class="dm-banner dm-bn-warn"><span>当前处于离线模式，数据将在联网后同步</span><button type="button">知道了</button></div>`,
          prompt: "跨页或持久状态提醒使用页内横幅（Banner / InfoBar），浅警告底 + 左侧或整框细色边，右侧最多 1 个简短处理按钮，直到条件解除或用户关闭才消失。",
        },
        {
          id: "info",
          label: "信息通知条",
          html: `<div class="dm-banner dm-bn-info"><span>有 2 份新备份可恢复</span><button type="button">去查看</button></div>`,
          prompt: "普通信息通知条使用浅蓝柔底 + 明确文字链接，不用刺眼红黄，也不要用弹窗打断当前浏览。",
        },
      ],
    },
    "callout-box": {
      interactive: false,
      variants: [
        {
          id: "warm",
          label: "暖杏提示条（小期）",
          html: `<div class="dm-callout dm-co-warm"><b>今晚 21:00 提示</b><div>有 2 批面包明天到期，收店前记得先下架。</div></div>`,
          prompt: "AI 回复或文档重点提示使用 Callout 条：左侧 3–4px 主题竖条 + 浅暖色柔底 + 圆角 8px + 内边距 10×12px，把关键行动建议从正文中清晰托出来。",
        },
        {
          id: "accent",
          label: "强调说明块",
          html: `<div class="dm-callout dm-co-acc"><b>设计要点</b><div>卡片正面只放 3 秒扫读信息，完整细节放进详情抽屉。</div></div>`,
          prompt: "技术说明使用主色左侧竖条 + 极浅主色底 Callout 块，标题加粗 700、正文简洁控制在 1–2 句。",
        },
      ],
    },
    "accordion": {
      interactive: true,
      variants: [
        {
          id: "std",
          label: "可展开折叠面板",
          html: `<details class="dm-acc" open><summary>已思考 2 秒（点击收起 / 展开）</summary><div>先核对了今天到期批次，再按到期时间升序排了 2 件明天要下架的面包。</div></details>`,
          prompt: "次要说明或 AI 思考过程使用原生折叠面板（Accordion），标题右侧用小三角指示开合状态，默认折叠省空间，展开后左缘与正文对齐。",
        },
      ],
    },
    "bottom-sheet": {
      interactive: true,
      variants: [
        {
          id: "std",
          label: "模态抽屉预览",
          html: `<div class="dm-sheet-mock"><div class="dm-sheet-body"><i class="dm-grab"></i><div class="dm-sheet-title">选择分类</div><div class="dm-sheet-grid"><span class="on">烘焙面包</span><span>饮品乳品</span><span>零食饼干</span><span>速食主食</span></div></div></div>`,
          prompt: "底部抽屉（Modal Bottom Sheet）顶部加 32×4dp 居中拖动手柄，上圆角 20–24dp，背后遮罩 36–45% 半透明黑；内容用 2 列大热区卡片单点即生效。",
        },
      ],
    },
    "dialog-modal": {
      interactive: false,
      variants: [
        {
          id: "std",
          label: "确认弹窗",
          html: `<div class="dm-dlg"><div class="dm-dlg-t">放弃未保存修改？</div><div class="dm-dlg-p">离开后当前填写的提醒时间不会保存。</div><div class="dm-dlg-a"><button type="button" class="dm-btn dm-btn-s">继续编辑</button><button type="button" class="dm-btn dm-btn-d">放弃修改</button></div></div>`,
          prompt: "模态对话框圆角 16–20dp，标题直接写清楚后果，正文不超过 2 句，按钮使用「具体动词」如「放弃修改 / 继续编辑」，不要写模糊的「确定 / 取消」。",
        },
      ],
    },
    "top-app-bar": {
      interactive: false,
      variants: [
        {
          id: "center",
          label: "居中标题（留期）",
          html: `<div class="dm-topbar"><span class="dm-tb-l">共 33 件</span><b>留期</b><span class="dm-tb-pill">已下架</span></div>`,
          prompt: "顶栏采用居中标题式（CenterAlignedTopAppBar），底色与页面完全一致、去掉多余底部分割线，右侧放单个紧凑胶囊按钮（如「已下架」），开启 Edge-to-Edge 沉浸。",
        },
        {
          id: "back",
          label: "二级返回页",
          html: `<div class="dm-topbar"><span class="dm-tb-back">‹ 返回</span><b>商品详情</b><span class="dm-tb-l">编辑</span></div>`,
          prompt: "二级详情页左上角提供带 48dp 隐形热区的「‹ 返回」按钮，标题居中 Bold 700，右上角最多放 1 个核心操作。",
        },
      ],
    },
    "bottom-nav-bar": {
      interactive: true,
      variants: [
        {
          id: "flat",
          label: "贴底三栏（推荐）",
          html: `<div class="dm-bnav" data-dm-seg><button type="button" class="active"><span>▦</span><b>在架</b></button><button type="button"><span>◫</span><b>日历</b></button><button type="button"><span>◉</span><b>小期</b></button></div>`,
          prompt: "底栏只放 3–5 个顶级频道，高度 56–64dp + 手势条安全区；背景比页面底色略深一级以形成层次感，选中态使用填充图标 + 主色文字，未选中用同尺寸描边图标。",
        },
      ],
    },
    "fab": {
      interactive: false,
      variants: [
        {
          id: "ext",
          label: "扩展胶囊 FAB",
          html: `<div class="dm-fab-stage"><span>列表底部预留 88dp 空白</span><button type="button" class="dm-fab">+ 拍照入库</button></div>`,
          prompt: "全屏唯一的核心新建操作做成右下角扩展胶囊 FAB（ExtendedFloatingActionButton），圆角 16dp 或全圆角，高度 48–56dp；列表末尾必须增加 contentPadding 避免最后一张卡片被挡住。",
        },
      ],
    },
    "list-item": {
      interactive: false,
      variants: [
        {
          id: "std",
          label: "四槽位标准行",
          html: `<div class="dm-li"><div class="dm-li-img">图</div><div class="dm-li-m"><b>桃李酵母面包</b><span>2026-12-21 · 1 个</span></div><span class="dm-badge dm-b-amb">明天到期</span></div>`,
          prompt: "采用标准四槽位 ListItem：左 48dp 圆角方图（leading）+ 中粗体标题与等宽日期副标题（headline/supporting）+ 右状态徽章或按钮（trailing），最小行高 56dp。",
        },
      ],
    },
    "calendar-grid": {
      interactive: false,
      variants: [
        {
          id: "wash",
          label: "三层语义色块（推荐）",
          html: `<div class="dm-cal"><span>30</span><span>1</span><span class="c-red">2<i></i></span><span>3</span><span class="c-amb">4<i></i></span><span class="c-today">5</span><span class="c-blu">6<i></i></span></div>`,
          prompt: "月历格子使用三层编码：过期红浅底红字红点、到期橙浅底橙字橙点、提醒蓝浅底蓝字蓝点；今天用实心主色圆配白字，跨月日期降低透明度灰显，格间留 4dp 缝。",
        },
      ],
    },
    "progress-stepper-inline": {
      interactive: false,
      variants: [
        {
          id: "think",
          label: "等待态 → 已思考",
          html: `<div class="dm-row"><span class="dm-think dm-think-live">◌ 思考中…</span><span>→</span><span class="dm-think">已思考 2 秒 ▸</span></div>`,
          prompt: "发送瞬间立刻在输入框上方渲染等待态胶囊「思考中…」，回复到达后原地平滑变成「已思考 N 秒 ▸」；与思考过程共用同一张回答气泡，避免气泡先空闪一秒。",
        },
      ],
    },
    "empty-state": {
      interactive: false,
      variants: [
        {
          id: "std",
          label: "引导型空态",
          html: `<div class="dm-empty"><b>没有匹配的词卡</b><span>试试清空筛选条件或切换到百科全书大全。</span><button type="button" class="dm-btn dm-btn-p">清空筛选</button></div>`,
          prompt: "空状态禁止一片死白：居中放轻量线框图标 + 一句明确原因 + 一个可直接点击的下一步动作按钮（如「清空筛选」或「新增第一条」）。",
        },
      ],
    },
    "corner-radius": {
      interactive: false,
      variants: [
        {
          id: "scale",
          label: "统一圆角阶梯",
          html: `<div class="dm-rad-row"><span style="border-radius:0">0</span><span style="border-radius:8px">8px</span><span style="border-radius:16px">16px</span><span style="border-radius:999px">胶囊</span></div>`,
          prompt: "全站圆角收口到 3 档 Token：小控件/输入框 8px、卡片/气泡/抽屉 16px、标签/按钮胶囊 999px；嵌套容器满足「外圆角 ≈ 内圆角 + 内边距」避免死角。",
        },
      ],
    },
    "font-weight-cjk": {
      interactive: false,
      variants: [
        {
          id: "cmp",
          label: "400 vs 700 真粗体",
          html: `<div class="dm-wt-row"><span style="font-weight:400">常规 400</span><span style="font-weight:700">真粗 700</span></div>`,
          prompt: "部分 Android 国产 ROM 系统字体缺失 Medium(500)/SemiBold(600) 字重，中文标题与强调数字统一使用 FontWeight.Bold (700) 确保真机肉眼清晰拉开层次。",
        },
      ],
    },
    "tabular-numerals": {
      interactive: false,
      variants: [
        {
          id: "cmp",
          label: "比例 vs 等宽数字",
          html: `<div class="dm-num-row"><div><small>比例数字</small><span>111.11</span><span>888.88</span></div><div class="on"><small>等宽 tabular-nums</small><span>111.11</span><span>888.88</span></div></div>`,
          prompt: "所有金额、库存计数、页码与倒计时必须开启 font-variant-numeric: tabular-nums（Compose fontFeatureSettings = \"tnum\"），确保竖向对齐且跳动时不左右晃。",
        },
      ],
    },
    "tinted-wash": {
      interactive: false,
      variants: [
        {
          id: "cmp",
          label: "柔底深字色阶",
          html: `<div class="dm-row"><span class="dm-badge dm-b-red">错误 / 过期</span><span class="dm-badge dm-b-amb">警告 / 到期</span><span class="dm-badge dm-b-blu">提示 / 计划</span></div>`,
          prompt: "状态高亮优先采用「8–15% 透明度的同色柔底（Tinted Wash）+ 高对比同色深字」，比大面积高饱和纯色块更耐看且文字可读性更高。",
        },
      ],
    },
    "touch-target": {
      interactive: false,
      variants: [
        {
          id: "std",
          label: "48dp 热区解耦",
          html: `<div class="dm-tt"><div class="dm-tt-box"><span class="dm-tt-ico">×</span></div><span>可见图标 20px，虚线可点热区扩大到 48×48px</span></div>`,
          prompt: "图标视觉尺寸可保持精致 18–24dp，但必须把点击容器的最小热区解耦扩大到 48×48dp（iOS 44×44pt），防止手指误触。",
        },
      ],
    },
  },

  // 72 组 Do / Don't 避坑规范（覆盖全部 61/61 高频 quick 词 + 11 个核心补充词）
  doDont: {
    "status-bar": { do: "浅色页面配深色系统图标，背景自然延伸至顶部。", dont: "把状态栏刷成刺眼纯白或死黑硬色带制造断层。" },
    "edge-to-edge": { do: "开启 Edge-to-Edge，再用 Insets 只给内容做安全留白。", dont: "为了避开状态栏直接在根容器粗暴写死 30dp paddingTop。" },
    "window-insets": { do: "顶栏用 statusBarsPadding，底栏用 navigationBarsPadding。", dont: "在不同机型上硬编码固定高度像素猜刘海和手势条。" },
    "ime-inset": { do: "给输入区单独应用 imePadding，避免与底栏 Insets 重复叠加。", dont: "软键盘弹出后把输入框盖住，或收起键盘后底部留一大块空白。" },
    "gesture-bar": { do: "列表末尾和固定底栏下方留出手势条高度缓冲。", dont: "把「确认/提交」主按钮紧贴屏幕最底边与系统横条打架。" },
    "main-content": { do: "让核心主舞台占画面最大视觉面积，辅栏克制退让。", dont: "把侧栏、顶栏、底栏和弹窗做得跟主角一样喧宾夺主。" },
    "title-bar": { do: "合并标题与工具栏减少高度，留出明确可拖动空白。", dont: "堆三层导航头挤占桌面小屏宝贵的垂直内容区。" },
    "split-pane": { do: "分栏分割线支持拖动并记住上次宽度偏好。", dont: "把双栏宽写死导致窄屏内容被挤成一字一换行。" },
    "sticky-header": { do: "分组标题吸顶时给实色/毛玻璃底防止与下方文字重影。", dont: "让吸顶分组标题透明，滚动时两层字糊在一起。" },
    "top-app-bar": { do: "顶栏最多放 1 个标题 + 左右各 1–2 个高频动作。", dont: "把 5 个按钮和搜索框全塞进同一条顶栏。" },
    "bottom-nav-bar": { do: "固定 3–5 个顶级频道，统一图标线宽与选中填充态。", dont: "把「拍照」「设置」这类一次性动作塞进底部主导航。" },
    "sidebar": { do: "宽屏常驻可折叠，窄屏自动收进抽屉菜单。", dont: "移动端网页强行保留固定 240px 侧栏把正文压扁。" },
    "segmented-control": { do: "用于同一份数据的 2–4 个视图切换（如明细/日历）。", dont: "拿分段控制器当提交按钮或放进超过 5 个长文字选项。" },
    "tabs": { do: "标签文案简短（2–4 字），指示条与当前激活项严格对齐。", dont: "放一整排折成两行的长标题标签。" },
    "sticky-navbar": { do: "控制吸顶高度 ≤56–64px 并加轻底色/毛玻璃隔离正文。", dont: "用 120px 双层吸顶头吃掉手机和笔记本首屏三分之一。" },
    "breadcrumb": { do: "层级超过 2 层时使用，中间过长用「…」折叠。", dont: "在扁平单层页面硬塞无意义的「首页 / 当前页」。" },
    "back-button": { do: "左上角返回按钮保底 ≥48dp 热区并与系统返回手势一致。", dont: "拦截返回键让用户退不出页面或丢失草稿。" },
    "card": { do: "单卡控制 3 层以内信息，靠留白和单层细线区分层次。", dont: "卡片里面套灰框、灰框里再套描边小框形成「俄罗斯套娃」。" },
    "bottom-sheet": { do: "加 32×4dp 拖动手柄和遮罩，支持下滑与点空白关闭。", dont: "在半屏抽屉里塞入超长复杂表单让键盘完全挡住按钮。" },
    "scrim": { do: "使用 32%–48% 半透明黑遮罩，让用户明确聚焦当前浮层。", dont: "遮罩太浅分不清前后层次，或太黑彻底遮死上下文。" },
    "dialog-modal": { do: "只在高风险/不可逆操作时打断用户，按钮写清动词。", dont: "保存成功、普通提示这类轻量反馈也弹居中模态框。" },
    "side-drawer": { do: "桌面端看详情不丢失左侧列表滚动位置和筛选状态。", dont: "每点一条记录就整页跳走，返回后还要重新翻找位置。" },
    "inspector-panel": { do: "按选中对象动态显示对应属性，分组折叠控制密度。", dont: "不管选中什么都一股脑铺开 40 个无效参数框。" },
    "popover-flyout": { do: "紧贴触发源弹出并自动避让屏幕边缘防裁切。", dont: "在手机小屏上塞进大号悬停气泡面板。" },
    "tooltip": { do: "只放简短补充说明或快捷键，不放必须点击的链接。", dont: "把关键操作提示藏进 Tooltip 里，触屏用户永远看不到。" },
    "dropdown-menu": { do: "危险项放在最底部隔开并标红，支持键盘上下键选择。", dont: "一个下拉菜单里塞 25 个平铺选项不分组。" },
    "filter-chip": { do: "单行横滑，选中态视觉明显且带一键「全部/重置」。", dont: "把十几个筛选胶囊折成三四行占满半个首屏。" },
    "search-bar": { do: "压紧高度至 36–40dp，输入实时过滤并支持「/」直达。", dont: "做成 56dp 笨重大白框抢走商品列表空间。" },
    "text-field": { do: "保留清晰标签 + 格式示例 + 具体错误原因提示。", dont: "仅靠 placeholder 当标签，用户一打字就忘了要填什么。" },
    "stepper": { do: "中间数字用等宽字体，减到最小值有清晰状态提示。", dont: "把「−」「+」做成 16px 小文字点不准。" },
    "switch-toggle": { do: "用于即时生效的开关，右侧状态变化自带反馈。", dont: "让用户拨完开关后还要去右上角点「保存」。" },
    "date-time-picker": { do: "默认选中合理值（如明天 / 21:00）并提供快捷选项。", dont: "只给裸文本输入框让用户自己猜日期格式。" },
    "fab": { do: "每屏只放 1 个核心新建入口，列表底留足空白防遮挡。", dont: "在右下角叠放 3 个圆形悬浮按钮像遥控器。" },
    "button-hierarchy": { do: "一屏 1 个实心主按钮，其余降级为次级/描边/文字。", dont: "满屏都是同样深的主色大按钮，用户不知道先点哪个。" },
    "trailing-action-pill": { do: "只放 1 个最高频复位或跳转动作（如「回今天」「已下架」）。", dont: "在顶栏右侧塞满 3 个不同颜色的胶囊。" },
    "icon-button": { do: "统一图标库，加 aria-label / contentDescription 与 48dp 热区。", dont: "混用粗细不一的图标或使用系统 Emoji 当功能按钮。" },
    "command-palette": { do: "支持 ⌘K / Ctrl+K 呼出并展示右侧快捷键提示。", dont: "只支持精确完整标题匹配而不支持模糊拼音/别名。" },
    "toolbar-command-bar": { do: "高频直接露出，低频统一收进「⋯」溢出菜单。", dont: "把 12 个功能按钮铺满两排挤掉内容区。" },
    "text-link-chevron": { do: "保持轻量文字权重，末端加「›」明确可点跳转。", dont: "给每个普通跳转都画一个沉重的实心按钮边框。" },
    "list-item": { do: "严格保持左图、中主副标题、右操作四槽位对齐。", dont: "一行里堆 6 行字、4 个徽章和 3 个按钮。" },
    "data-table": { do: "文字左对齐、数字右对齐等宽，宽表冻结首列。", dont: "把金额和库存居中对齐导致小数点参差不齐。" },
    "tree-view": { do: "缩进层级清晰（12–16px），选中行整行轻底高亮。", dont: "展开 5 层后完全分不清父子归属关系。" },
    "calendar-grid": { do: "浅底色块 + 加粗数字 + 圆点三层编码，跨月日期灰显。", dont: "只在日期下画一个 3dp 极小淡点让人贴着屏幕找。" },
    "event-dot": { do: "控制单格最多 2–3 个圆点并配图例胶囊说明含义。", dont: "用 6 种相近颜色小点不配任何文字说明。" },
    "chat-bubble": { do: "左右气泡统一圆角规范与内边距，思考过程内嵌同一张气泡。", dont: "一边大圆角一边像矩形，或思考条孤零零飘在气泡外。" },
    "badge-pill": { do: "使用浅底同色深字胶囊，单屏状态色控制在 3–4 种。", dont: "到处挂高饱和纯红纯黄实心角标制造视觉焦虑。" },
    "snackbar-toast": { do: "2–3 秒自动消失，连点时替换旧提示并重算计时。", dont: "弹一排重叠的提示框挡住底部输入或导航栏。" },
    "banner-infobar": { do: "用于离线/同步失败/备份可用等需持久可见的状态。", dont: "一打开页面连叠 3 条横幅把首屏全挤下去。" },
    "empty-state": { do: "写清「为什么空」并给 1 个直接解决按钮（如清空筛选）。", dont: "只显示冷冰冰两个字「暂无数据」或完全白屏。" },
    "margin-padding-gap": { do: "使用 4/8px 倍数阶梯（4, 8, 12, 16, 24）保持韵律。", dont: "随手写 7px、13px、19px 导致视觉边缘处处差一点。" },
    "corner-radius": { do: "全站收口到 3 档圆角；嵌套容器外圆角大于内圆角。", dont: "同一张卡片里同时混用 0px 直角、6px 和 28px 圆角。" },
    "hairline-divider": { do: "优先靠留白分组，必要时才用 0.5–1px 极浅灰细线。", dont: "每个区块上下左右都画一圈深灰色实线框。" },
    "font-weight-cjk": { do: "中文标题强调直接用 Bold(700)，正文用 Regular(400)。", dont: "在国产 Android ROM 上依赖几乎看不出差别的 Medium(500)。" },
    "tabular-numerals": { do: "金额、数量、倒计时统一开启 tabular-nums 等宽。", dont: "用默认比例数字做跳动计时器或账单金额列。" },
    "tinted-wash": { do: "用 8–15% 浅底配深字，既醒目又不刺眼耐看。", dont: "直接拿大面积纯红/纯橙做背景配白字。" },
    "ellipsis": { do: "单行标题截断时保住右侧徽章/按钮对齐，详情里看全称。", dont: "把重要英文官方名或核心操作按钮硬截断成半个词。" },
    "touch-target": { do: "视觉图标精致，透明点击热区保证 ≥48dp / 44pt。", dont: "直接把图标按钮热区锁死成 18×18px 让用户点空。" },
    "programmatic-vs-drag": { do: "程序自动滚底不收键盘，仅手指主动拖拽时收起键盘。", dont: "回复一变长触发自动滚动就把用户正在打字的键盘收掉。" },
    "focus-ring": { do: "用 :focus-visible 只在键盘 Tab 导航时显示清晰焦点环。", dont: "为了好看直接写 outline: none 导致键盘用户迷路。" },
    "draft-persistence": { do: "未发送输入按页/会话暂存，切页回来原样保留。", dont: "切去查个商品名再切回输入框文字全清空。" },
    "z-keyboard-dismiss": { do: "发送、点列表空白、拖拽列表或离开页面时主动收起键盘。", dont: "发完长问题后键盘一直挡住大半屏逼用户按返回键。" },
    // 补充 11 个高频实用项
    "accordion": { do: "默认收起低频细节，标题说清里面有什么。", dont: "把必填字段或核心操作藏进折叠面板里。" },
    "checkbox-radio": { do: "整行文字皆可点击，多选/单选形状语义严格分开。", dont: "用方形复选框实现互斥单选让用户误解。" },
    "slider": { do: "实时回显数值，关键精确值同时支持键盘/输入框微调。", dont: "在窄条上没有任何数值反馈只能盲拖。" },
    "callout-box": { do: "每段回复或一页最多 1–2 个，真正用于托出核心结论。", dont: "把每一段正文都套上彩色左竖条变成彩虹墙。" },
    "progress-stepper-inline": { do: "发送瞬间立刻占位，结束后平滑折叠并与正文同气泡。", dont: "等待 1 秒空白后再突然弹出独立卡片造成页面跳动。" },
    "snackbar-undo": { do: "删除/归档先执行再给 4 秒撤销，操作流畅不打断。", dont: "普通可恢复操作也要弹出两道确认框。" },
    "z-confirmation-copy": { do: "按钮文案直接写「删除草稿」「换上备份」等动作动词。", dont: "千篇一律写「确定 / 取消」让用户不敢下手。" },
    "z-color-blind-safe": { do: "同时结合颜色 + 图标/圆点 + 短文字三重编码状态。", dont: "仅靠红绿两个小点区分危险与安全。" },
    "z-icon-system": { do: "统一采用同源线性图标库，选中态切填充态。", dont: "在正式产品 UI 里直接贴彩色系统 Emoji。" },
    "selection-state": { do: "完整覆盖默认、悬停、按下、选中、禁用五态。", dont: "点了按钮没有任何按压反馈导致用户连点两次。" },
    "z-loading-button": { do: "提交中禁用点击并展示转圈，防止重复下单或写入。", dont: "点完提交没反应让用户以为卡死狂点 5 次。" },
  },
};
