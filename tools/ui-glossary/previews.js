/**
 * 163 个跨端 UI 专业名词的主题自适应微缩 SVG 示意图
 * - 零外网依赖，全部使用 viewBox="0 0 280 96" 与 CSS 变量适配浅色/深色主题
 * - 挂载到 window.UI_GLOSSARY_PREVIEWS[termId] = { svg, caption }
 */
(() => {
  const C = {
    card: "var(--card)",
    bg: "var(--bg)",
    elev: "var(--bg-elev)",
    line: "var(--line)",
    strong: "var(--line-strong)",
    ink: "var(--ink)",
    muted: "var(--ink-muted)",
    soft: "var(--ink-soft)",
    acc: "var(--accent)",
    accW: "var(--accent-wash)",
    accI: "var(--accent-ink)",
    warm: "var(--warm)",
    warmW: "var(--warm-wash)",
    red: "#E02D24",
    redW: "rgba(224,45,36,.13)",
    amb: "#D97706",
    ambW: "rgba(217,119,6,.15)",
    blu: "#1677FF",
    bluW: "rgba(22,119,255,.13)",
    grn: "#16A34A",
    grnW: "rgba(22,163,74,.14)",
    wh: "#FFFFFF",
  };

  const wrap = (inner) =>
    `<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  const r = (x, y, w, h, rx = 4, f = C.card, s = C.strong, sw = 1, extra = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ""}${extra ? ` ${extra}` : ""}/>`;
  const t = (x, y, txt, sz = 9, f = C.ink, w = 500, anc = "start", extra = "") =>
    `<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" font-weight="${w}" text-anchor="${anc}" font-family="system-ui,-apple-system,sans-serif"${extra ? ` ${extra}` : ""}>${txt}</text>`;
  const c = (cx, cy, rad, f = C.acc, s = "", sw = 1) =>
    `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ""}/>`;
  const ln = (x1, y1, x2, y2, s = C.strong, sw = 1, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${sw}"${extra ? ` ${extra}` : ""}/>`;
  const pill = (x, y, w, h, txt, bg = C.accW, fg = C.accI, s = "", sz = 8.5) =>
    r(x, y, w, h, h / 2, bg, s, s ? 1 : 0) + t(x + w / 2, y + h / 2 + 3, txt, sz, fg, 700, "middle");
  const P = {};
  const add = (id, inner, caption, scope = "local") => { P[id] = { svg: wrap(inner), caption, scope }; };
  const addFull = (id, inner, caption) => { P[id] = { svg: `<svg viewBox="0 0 280 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`, caption, scope: "full" }; };

  // 左侧整机手机骨架 + 右侧局部放大说明区
  const phoneCtx = (hl, detail, ly = 52) =>
    r(14, 5, 58, 94, 11, C.card, C.strong, 1.4) +
    r(18, 9, 50, 86, 8, C.bg, C.line, 0.7) +
    r(33, 11, 20, 4, 2, C.line, "", 0) +
    // 淡灰参考线（模拟列表内容）
    r(22, 27, 42, 6, 2, C.elev, "", 0) +
    r(22, 37, 36, 6, 2, C.elev, "", 0) +
    r(22, 47, 42, 12, 3, C.elev, "", 0) +
    r(22, 63, 42, 12, 3, C.elev, "", 0) +
    r(31, 90, 24, 2.5, 1.2, C.strong, "", 0, 'opacity=".5"') +
    hl +
    ln(74, ly, 92, 52, C.acc, 1.1, 'stroke-dasharray="2.5 2"') +
    c(74, ly, 2.4, C.acc) +
    r(92, 10, 176, 84, 10, C.card, C.line, 1) +
    detail;

  // 左侧整窗桌面/网页骨架 + 右侧局部放大说明区
  const winCtx = (hl, detail, lx = 114, ly = 52) =>
    r(10, 12, 106, 80, 8, C.card, C.strong, 1.4) +
    r(11, 13, 104, 13, 6, C.elev, C.line, 0.6) +
    c(18, 19.5, 2, "#E05246") + c(24, 19.5, 2, "#E8AE3B") + c(30, 19.5, 2, "#4BAE4F") +
    r(16, 31, 24, 54, 3, C.elev, "", 0) +
    r(45, 31, 65, 16, 3, C.elev, "", 0) +
    r(45, 51, 65, 34, 3, C.elev, "", 0) +
    hl +
    ln(lx, ly, 128, 52, C.acc, 1.1, 'stroke-dasharray="2.5 2"') +
    c(lx, ly, 2.4, C.acc) +
    r(128, 12, 142, 80, 10, C.card, C.line, 1) +
    detail;

  // ==================== 1. anatomy 屏幕骨架 (18) ====================
  add("status-bar",
    r(34, 10, 212, 76, 14, C.card, C.strong, 1.2) +
    r(35, 11, 210, 22, 12, C.elev, "") +
    t(48, 25, "20:00", 9, C.ink, 700) +
    t(232, 25, "5G · 92%", 8.5, C.muted, 600, "end") +
    r(124, 15, 32, 10, 5, C.ink, "", 0, 'opacity=".15"') +
    ln(35, 33, 245, 33, C.line, 1) +
    t(140, 54, "内容区（Status Bar 在最上方）", 9, C.muted, 500, "middle") +
    pill(82, 62, 116, 16, "浅底配深色图标", C.accW, C.accI, "", 8),
    "最顶部显示时间、信号和电量的系统栏"
  );

  add("edge-to-edge",
    // 左：非沉浸（反例）
    r(24, 8, 92, 80, 10, C.card, C.strong) +
    r(25, 9, 90, 14, 6, C.redW, "") +
    t(70, 19, "死白/黑边", 7, C.red, 700, "middle") +
    r(25, 72, 90, 15, 6, C.redW, "") +
    t(70, 82, "底部断层", 7, C.red, 700, "middle") +
    t(70, 50, "非沉浸", 8.5, C.muted, 600, "middle") +
    // 右：Edge-to-Edge（正例）
    r(164, 8, 92, 80, 10, C.accW, C.acc, 1.4) +
    t(174, 21, "9:41", 7.5, C.accI, 700) +
    t(246, 21, "100%", 7, C.accI, 600, "end") +
    t(210, 50, "底色铺满整屏", 8.5, C.accI, 700, "middle") +
    r(194, 80, 32, 3, 1.5, C.accI, "", 0, 'opacity=".55"') +
    t(140, 50, "→", 13, C.muted, 700, "middle"),
    "左：上下断层（反例）；右：底色铺满屏幕边缘"
  );

  add("window-insets",
    r(54, 6, 172, 84, 14, C.card, C.strong, 1.2) +
    r(55, 7, 170, 18, 10, C.warmW, C.warm, 0.9, 'stroke-dasharray="3 2"') +
    t(140, 19, "statusBars 安全区", 7.5, C.warm, 700, "middle") +
    r(64, 30, 152, 36, 6, C.accW, C.acc, 0.8) +
    t(140, 51, "实际可放内容的区域", 8.5, C.accI, 700, "middle") +
    r(55, 71, 170, 18, 10, C.warmW, C.warm, 0.9, 'stroke-dasharray="3 2"') +
    t(140, 83, "navigationBars 安全区", 7.5, C.warm, 700, "middle"),
    "上下虚线框就是系统要你避开的 WindowInsets"
  );

  add("ime-inset",
    r(46, 6, 188, 84, 12, C.card, C.strong, 1.2) +
    r(56, 14, 104, 18, 9, C.elev, "") +
    t(66, 26, "AI 回答内容上推", 7.5, C.ink, 600) +
    r(54, 38, 172, 20, 10, C.card, C.acc, 1.4) +
    t(64, 51, "输入框贴着键盘上沿", 8, C.accI, 700) +
    r(47, 61, 186, 28, 6, C.elev, C.line) +
    r(56, 67, 22, 16, 3, C.card, C.line) +
    r(82, 67, 22, 16, 3, C.card, C.line) +
    r(108, 67, 68, 16, 3, C.card, C.line) +
    t(142, 78, "软键盘 IME", 7.5, C.muted, 600, "middle") +
    r(180, 67, 44, 16, 3, C.accW, C.acc, 0.8) +
    t(202, 78, "发送", 7.5, C.accI, 700, "middle"),
    "键盘弹起时输入框必须紧贴键盘上沿不遮挡"
  );

  add("gesture-bar",
    r(44, 12, 192, 72, 12, C.card, C.strong, 1.2) +
    r(54, 22, 172, 34, 6, C.elev, "") +
    t(140, 42, "列表底部留出约 24dp 缓冲", 8.5, C.muted, 500, "middle") +
    r(106, 72, 68, 4.5, 2.2, C.ink, "", 0, 'opacity=".7"') +
    ln(140, 66, 140, 58, C.warm, 1.2) +
    t(140, 64, "↑ 上滑回桌面", 7, C.warm, 700, "middle"),
    "屏幕最底部的系统手势横条，别让按钮压在它上面"
  );

  add("main-content",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(20, 10, 240, 14, 6, C.elev, C.line) +
    r(20, 24, 46, 62, 4, C.elev, C.line) +
    t(43, 58, "侧栏", 7.5, C.muted, 600, "middle") +
    r(72, 30, 180, 50, 6, C.accW, C.acc, 1.4) +
    t(162, 53, "Main Content 主舞台", 9.5, C.accI, 700, "middle") +
    t(162, 67, "页面核心内容与最大面积", 7.5, C.accI, 500, "middle"),
    "扣掉导航与工具栏后，面积最大的核心内容区"
  );

  add("title-bar",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(20, 12, 240, 24, 8, C.elev, C.line) +
    c(34, 24, 4, "#E05246") + c(47, 24, 4, "#E8AE3B") + c(60, 24, 4, "#4BAE4F") +
    t(140, 27, "文档名称 — 标题栏", 8.5, C.ink, 700, "middle") +
    t(248, 27, "— □ ×", 8.5, C.muted, 600, "end") +
    t(140, 62, "窗口顶部：红绿灯 / 最小化关闭 + 可拖动区", 8, C.muted, 500, "middle"),
    "桌面窗口最顶部，左侧 macOS 红绿灯 / 右侧 Windows 按钮"
  );

  add("menu-bar",
    r(18, 12, 244, 72, 8, C.card, C.strong) +
    r(18, 12, 244, 20, 6, C.elev, C.line) +
    t(30, 25, "文件", 8.5, C.ink, 700) +
    r(54, 15, 28, 14, 3, C.accW, C.acc, 0.8) +
    t(68, 25, "编辑", 8.5, C.accI, 700, "middle") +
    t(92, 25, "视图", 8.5, C.ink, 600) +
    t(120, 25, "窗口", 8.5, C.ink, 600) +
    t(148, 25, "帮助", 8.5, C.ink, 600) +
    r(54, 32, 84, 44, 5, C.card, C.strong, 1) +
    t(62, 46, "撤销        ⌘Z", 7.5, C.ink, 500) +
    t(62, 59, "重做      ⌘⇧Z", 7.5, C.ink, 500) +
    t(62, 71, "查找        ⌘F", 7.5, C.ink, 500),
    "File / Edit / View 这类层级菜单条"
  );

  add("desktop-status-bar",
    r(20, 14, 240, 68, 8, C.card, C.strong) +
    t(140, 44, "编辑区 / 文件列表", 9, C.muted, 500, "middle") +
    r(20, 62, 240, 20, 6, C.acc, "") +
    t(30, 75, "⎇ main   ✕ 0  ⚠ 2", 8, C.wh, 600) +
    t(250, 75, "Ln 42, Col 8  UTF-8", 7.5, C.wh, 500, "end"),
    "桌面软件最底部的细条，放分支、字数、行列号等只读状态"
  );

  add("split-pane",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(24, 16, 108, 64, 5, C.elev, C.line) +
    t(78, 51, "左面板", 9, C.ink, 600, "middle") +
    ln(140, 14, 140, 82, C.acc, 2.5) +
    r(135, 42, 10, 14, 3, C.acc, "") +
    t(140, 52, "⋮", 9, C.wh, 700, "middle") +
    r(148, 16, 108, 64, 5, C.accW, C.acc, 0.9) +
    t(202, 51, "右面板（可拖宽）", 8.5, C.accI, 700, "middle"),
    "中间分割线支持左右拖动，改变两栏宽度比例"
  );

  add("master-detail",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(26, 18, 80, 16, 4, C.elev, "") +
    r(26, 38, 80, 16, 4, C.accW, C.acc, 1.1) +
    t(34, 49, "选中项 ▶", 7.5, C.accI, 700) +
    r(26, 58, 80, 16, 4, C.elev, "") +
    ln(114, 14, 114, 82, C.line, 1) +
    t(126, 34, "右侧显示选中项详情", 9, C.ink, 700) +
    r(126, 44, 120, 6, 3, C.elev, "") +
    r(126, 56, 94, 6, 3, C.elev, "") +
    r(126, 68, 108, 6, 3, C.elev, ""),
    "左边选一条、右边立刻显示它的详情（两栏联动）"
  );

  add("responsive-breakpoint",
    // 手机
    r(22, 22, 34, 56, 6, C.card, C.strong) +
    r(26, 30, 26, 32, 3, C.accW, "") +
    r(26, 67, 26, 7, 2, C.elev, "") +
    t(39, 89, "手机 1列", 7.5, C.muted, 600, "middle") +
    // 平板
    r(74, 18, 66, 60, 6, C.card, C.strong) +
    r(78, 26, 16, 46, 3, C.elev, "") +
    r(98, 26, 38, 46, 3, C.accW, "") +
    t(107, 89, "平板 2列", 7.5, C.muted, 600, "middle") +
    // 桌面
    r(158, 14, 100, 64, 6, C.card, C.strong) +
    r(162, 22, 20, 50, 3, C.elev, "") +
    r(186, 22, 46, 50, 3, C.accW, "") +
    r(236, 22, 18, 50, 3, C.warmW, "") +
    t(208, 89, "桌面 3列", 7.5, C.muted, 600, "middle"),
    "按屏幕宽度断点（600/840dp 或 768/1024px）重排栏数"
  );

  add("z-index-layer",
    r(36, 56, 150, 28, 6, C.elev, C.strong) +
    t(178, 73, "底层 页面", 7.5, C.muted, 600, "end") +
    r(64, 34, 150, 28, 6, C.card, C.strong) +
    t(206, 51, "中层 弹窗/抽屉", 7.5, C.ink, 600, "end") +
    r(92, 12, 150, 26, 6, C.accW, C.acc, 1.3) +
    t(234, 28, "顶层 Toast 提醒", 7.5, C.accI, 700, "end"),
    "谁盖住谁的堆叠层级：Toast 通常浮在最顶层"
  );

  add("safe-area-cutout",
    r(36, 10, 208, 76, 14, C.card, C.strong, 1.2) +
    r(108, 16, 64, 14, 7, C.ink, "") +
    c(156, 23, 3, C.muted) +
    r(46, 36, 188, 40, 6, C.accW, C.acc, 0.9, 'stroke-dasharray="3 2"') +
    t(140, 56, "挖孔 / 灵动岛下方安全区", 8.5, C.accI, 700, "middle") +
    t(140, 69, "关键文字与按钮必须避开顶部黑槽", 7, C.muted, 500, "middle"),
    "刘海、挖孔摄像头和灵动岛区域不能挡住关键文字"
  );

  add("sticky-header",
    r(46, 8, 188, 80, 10, C.card, C.strong) +
    r(47, 9, 186, 22, 8, C.accW, C.acc, 1) +
    t(58, 23, "A  （滚动时吸在顶部）", 8.5, C.accI, 700) +
    t(58, 45, "阿梅面包 · 2026-12-21", 8, C.ink, 500) +
    ln(58, 52, 222, 52, C.line, 0.8) +
    t(58, 65, "奥利奥饼干 · 2026-12-25", 8, C.ink, 500) +
    ln(58, 72, 222, 72, C.line, 0.8) +
    t(58, 83, "安慕希酸奶 · 2026-12-28", 8, C.muted, 500),
    "内容向上滚动时，分组标题会钉在屏幕顶边不消失"
  );

  add("app-shell",
    r(20, 8, 240, 80, 10, C.card, C.strong) +
    r(20, 8, 240, 18, 8, C.warmW, C.warm, 0.9) +
    t(140, 20, "固定外壳：顶栏", 7.5, C.warm, 700, "middle") +
    r(20, 26, 48, 44, 0, C.warmW, C.warm, 0.9) +
    t(44, 51, "侧栏", 7.5, C.warm, 700, "middle") +
    r(20, 70, 240, 18, 8, C.warmW, C.warm, 0.9) +
    t(140, 82, "固定外壳：底栏", 7.5, C.warm, 700, "middle") +
    r(74, 31, 178, 34, 6, C.accW, C.acc, 1) +
    t(163, 51, "中间页面切换，外壳不动", 8.5, C.accI, 700, "middle"),
    "切页时不动的固定框架（顶栏/侧栏/底栏）"
  );

  add("global-header-actions",
    r(20, 24, 240, 48, 10, C.card, C.strong) +
    t(34, 52, "Logo / 页面标题", 9, C.muted, 600) +
    pill(144, 37, 36, 22, "+ 新建", C.acc, C.wh, "", 8) +
    c(195, 48, 10, C.elev, C.line) + t(195, 51, "?", 9, C.ink, 700, "middle") +
    c(220, 48, 10, C.elev, C.line) + t(220, 51, "🔔", 8, C.ink, 500, "middle") +
    c(244, 48, 10, C.warmW, C.warm) + t(244, 51, "我", 8, C.warm, 700, "middle"),
    "全局顶栏右上角常驻的工具组：新建、通知、头像"
  );

  add("window-controls-spacer",
    r(20, 20, 240, 56, 8, C.card, C.strong) +
    r(20, 20, 240, 26, 8, C.elev, C.line) +
    c(34, 33, 4, "#E05246") + c(46, 33, 4, "#E8AE3B") + c(58, 33, 4, "#4BAE4F") +
    r(74, 24, 134, 18, 4, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(141, 36, "按住这里拖动窗口", 8, C.accI, 700, "middle") +
    t(248, 36, "— □ ×", 8, C.muted, 600, "end") +
    t(140, 62, "无边框窗口必须留出可拖拽空白区", 8, C.muted, 500, "middle"),
    "标题栏上不放按钮、专供鼠标按住拖动窗口的区域"
  );

  // ==================== 2. navigation 导航切换 (19) ====================
  add("top-app-bar",
    r(24, 20, 232, 56, 12, C.card, C.strong) +
    r(25, 21, 230, 40, 10, C.bg, C.line) +
    t(42, 45, "‹ 返回", 9.5, C.accI, 600) +
    t(140, 45, "居中标题", 11, C.ink, 700, "middle") +
    pill(200, 31, 44, 20, "已下架", C.elev, C.ink, C.strong, 8) +
    t(140, 71, "左返回 · 中标题 · 右最多 1–2 个操作", 7.5, C.muted, 500, "middle"),
    "移动 App 页面最上方的标准标题操作栏"
  );

  add("large-top-app-bar",
    r(24, 10, 108, 76, 10, C.card, C.strong) +
    t(36, 36, "设置", 16, C.ink, 700) +
    r(36, 46, 84, 12, 6, C.elev, "") +
    t(78, 55, "搜索", 7.5, C.muted, 500, "middle") +
    t(78, 76, "滚顶：大标题", 7.5, C.accI, 600, "middle") +
    t(140, 50, "→", 13, C.muted, 700, "middle") +
    r(148, 10, 108, 76, 10, C.card, C.strong) +
    r(149, 11, 106, 22, 8, C.elev, C.line) +
    t(202, 25, "设置", 9.5, C.ink, 700, "middle") +
    r(160, 42, 84, 12, 4, C.bg, C.line) +
    r(160, 58, 84, 12, 4, C.bg, C.line) +
    t(202, 80, "上滑后缩成小标题", 7.5, C.accI, 600, "middle"),
    "iOS 设置/备忘录常见：大标题上滑时折叠成居中小标题"
  );

  add("bottom-nav-bar",
    r(24, 18, 232, 60, 10, C.card, C.strong) +
    r(25, 38, 230, 39, 8, C.elev, C.line) +
    r(42, 44, 44, 18, 9, C.accW, "") +
    t(64, 56, "■", 9, C.accI, 700, "middle") +
    t(64, 71, "在架", 8, C.accI, 700, "middle") +
    t(140, 56, "□", 9, C.muted, 600, "middle") +
    t(140, 71, "日历", 8, C.muted, 500, "middle") +
    t(216, 56, "○", 9, C.muted, 600, "middle") +
    t(216, 71, "小期", 8, C.muted, 500, "middle") +
    t(140, 31, "3–5 个顶级频道，图标 + 短字", 8, C.muted, 500, "middle"),
    "手机底部最核心的频道切换栏（不超过 5 个）"
  );

  add("navigation-rail",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(20, 10, 42, 76, 6, C.elev, C.line) +
    r(26, 18, 30, 16, 8, C.accW, "") +
    t(41, 29, "⌂", 10, C.accI, 700, "middle") +
    t(41, 49, "✉", 10, C.muted, 600, "middle") +
    t(41, 69, "⚙", 10, C.muted, 600, "middle") +
    t(160, 46, "平板/宽屏左侧竖排图标轨", 9, C.ink, 600, "middle") +
    t(160, 60, "宽度通常 56–80dp", 8, C.muted, 500, "middle"),
    "平板或桌面最左侧的窄竖排导航栏"
  );

  add("navigation-drawer",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(120, 10, 140, 76, 6, "rgba(0,0,0,.16)", "") +
    r(20, 10, 106, 76, 6, C.card, C.acc, 1.3) +
    r(28, 18, 90, 16, 6, C.accW, "") +
    t(38, 29, "收件箱", 8.5, C.accI, 700) +
    t(38, 49, "已星标", 8.5, C.ink, 500) +
    t(38, 67, "草稿箱", 8.5, C.ink, 500) +
    t(190, 51, "遮罩 Scrim", 8, C.wh, 700, "middle"),
    "从左侧拉出来的导航菜单，右侧页面被蒙层压暗"
  );

  add("sidebar",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(20, 10, 76, 76, 6, C.elev, C.line) +
    t(30, 25, "工作区", 8, C.muted, 700) +
    r(26, 31, 64, 15, 4, C.accW, "") +
    t(34, 41, "当前页面", 8, C.accI, 700) +
    t(34, 57, "文档二", 8, C.ink, 500) +
    t(34, 72, "设置", 8, C.ink, 500) +
    t(178, 51, "主内容区（左侧栏可折叠）", 8.5, C.muted, 500, "middle"),
    "Web / 桌面左侧常驻的目录与导航栏"
  );

  add("segmented-control",
    r(42, 26, 196, 32, 16, C.elev, C.strong) +
    r(46, 30, 62, 24, 12, C.card, C.line, 1) +
    t(77, 45, "日", 10, C.ink, 700, "middle") +
    t(140, 45, "周", 10, C.muted, 600, "middle") +
    t(202, 45, "月", 10, C.muted, 600, "middle") +
    t(140, 74, "同一份数据切视图，带滑动白底胶囊", 8, C.muted, 500, "middle"),
    "多选一视图切换器（如 明细 | 日历、日 | 周 | 月）"
  );

  add("tabs",
    r(24, 24, 232, 48, 8, C.card, C.strong) +
    t(56, 46, "全部", 9.5, C.accI, 700, "middle") +
    r(36, 52, 40, 3, 1.5, C.acc, "") +
    t(120, 46, "进行中", 9.5, C.muted, 500, "middle") +
    t(186, 46, "已完成", 9.5, C.muted, 500, "middle") +
    t(236, 46, "更多", 9.5, C.muted, 500, "middle") +
    ln(24, 55, 256, 55, C.line, 1) +
    t(140, 84, "下划线指示当前选中的选项卡", 8, C.muted, 500, "middle"),
    "水平排列的选项卡，底部有高亮横线"
  );

  add("sticky-navbar",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(21, 13, 238, 22, 6, C.card, C.acc, 1.2) +
    c(34, 24, 5, C.acc) +
    t(46, 27, "Brand", 8.5, C.ink, 700) +
    t(140, 27, "产品  文档  价格", 8, C.muted, 600, "middle") +
    pill(216, 17, 36, 14, "登录", C.acc, C.wh, "", 7) +
    r(32, 42, 216, 12, 4, C.elev, "") +
    r(32, 58, 176, 12, 4, C.elev, "") +
    t(140, 79, "↓ 页面往下滚，顶部导航条始终吸顶", 7.5, C.muted, 500, "middle"),
    "网页滚动时固定贴在浏览器最上方的导航条"
  );

  add("breadcrumb",
    r(20, 28, 240, 36, 8, C.card, C.strong) +
    t(34, 49, "工作台", 9, C.muted, 500) +
    t(66, 49, "/", 9, C.soft, 600) +
    t(76, 49, "订单管理", 9, C.muted, 500) +
    t(118, 49, "/", 9, C.soft, 600) +
    pill(128, 37, 68, 18, "全部订单", C.accW, C.accI, "", 8.5) +
    t(140, 79, "告诉用户当前在哪一层，点上级直接返回", 8, C.muted, 500, "middle"),
    "层级路径导航（如 仓库 / src / Button.tsx）"
  );

  add("back-button",
    r(24, 22, 232, 50, 10, C.card, C.strong) +
    r(34, 31, 66, 32, 8, C.accW, C.acc, 1.2, 'stroke-dasharray="3 2"') +
    t(44, 51, "‹ 返回", 11, C.accI, 700) +
    t(156, 51, "二级详情页", 10.5, C.ink, 700, "middle") +
    t(140, 84, "左上角返回按钮 + 热区至少 48×48dp", 8, C.muted, 500, "middle"),
    "返回上一级页面的按钮，虚线示意扩大后的点击热区"
  );

  add("activity-bar",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(20, 10, 28, 76, 6, C.ink, "") +
    r(20, 18, 3, 20, 1.5, C.acc, "") +
    t(34, 32, "▤", 10, C.wh, 700, "middle") +
    t(34, 51, "⌕", 10, C.soft, 600, "middle") +
    t(34, 70, "⎇", 10, C.soft, 600, "middle") +
    r(48, 10, 68, 76, 0, C.elev, C.line) +
    t(82, 50, "文件树", 8, C.muted, 600, "middle") +
    t(186, 50, "代码编辑主区", 8.5, C.muted, 500, "middle"),
    "VS Code 最左侧那条极窄的深色图标条"
  );

  add("pagination",
    r(24, 30, 232, 36, 8, C.card, C.strong) +
    t(42, 52, "‹ 上一页", 8.5, C.muted, 600) +
    t(92, 52, "1", 9, C.ink, 600, "middle") +
    r(108, 37, 22, 22, 6, C.acc, "") +
    t(119, 52, "2", 9, C.wh, 700, "middle") +
    t(144, 52, "3  …  12", 9, C.ink, 600, "middle") +
    t(236, 52, "下一页 ›", 8.5, C.accI, 700, "end"),
    "表格或搜索结果底部的页码切换器"
  );

  add("stepper-wizard",
    ln(58, 38, 222, 38, C.line, 2.5) +
    ln(58, 38, 140, 38, C.acc, 2.5) +
    c(58, 38, 11, C.acc) + t(58, 42, "✓", 9, C.wh, 700, "middle") +
    t(58, 62, "1. 填信息", 8, C.ink, 600, "middle") +
    c(140, 38, 11, C.card, C.acc, 2.2) + t(140, 42, "2", 9, C.accI, 700, "middle") +
    t(140, 62, "2. 付款", 8, C.accI, 700, "middle") +
    c(222, 38, 11, C.elev, C.strong, 1.5) + t(222, 42, "3", 9, C.muted, 600, "middle") +
    t(222, 62, "3. 完成", 8, C.muted, 500, "middle"),
    "把长流程拆成「第 1 步 → 第 2 步 → 第 3 步」向导"
  );

  add("anchor-toc",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(32, 22, 132, 8, 4, C.elev, "") +
    r(32, 36, 118, 6, 3, C.elev, "") +
    r(32, 48, 126, 6, 3, C.elev, "") +
    r(32, 60, 108, 6, 3, C.elev, "") +
    ln(178, 18, 178, 78, C.line, 1) +
    t(186, 28, "本页目录", 8, C.muted, 700) +
    ln(178, 36, 178, 50, C.acc, 2.5) +
    t(186, 46, "安装步骤", 8, C.accI, 700) +
    t(186, 60, "参数说明", 8, C.muted, 500) +
    t(186, 74, "常见问题", 8, C.muted, 500),
    "文档页右侧的「On this page」，滚动时高亮当前章节"
  );

  add("app-bar-bottom",
    r(24, 16, 232, 64, 12, C.card, C.strong) +
    t(140, 38, "当前照片 / 选中内容", 8.5, C.muted, 500, "middle") +
    r(25, 48, 230, 31, 8, C.elev, C.line) +
    t(56, 67, "分享", 8.5, C.ink, 600, "middle") +
    t(110, 67, "编辑", 8.5, C.ink, 600, "middle") +
    t(166, 67, "收藏", 8.5, C.ink, 600, "middle") +
    t(222, 67, "删除", 8.5, C.red, 700, "middle"),
    "对当前内容执行操作的底栏（不同于切换频道的底栏）"
  );

  add("segmented-tabs-web",
    r(28, 24, 224, 34, 8, C.elev, C.strong) +
    r(32, 28, 68, 26, 6, C.card, C.line) +
    t(66, 44, "≡ 列表", 9, C.ink, 700, "middle") +
    t(140, 44, "⊞ 看板", 9, C.muted, 600, "middle") +
    t(214, 44, "▦ 日历", 9, C.muted, 600, "middle") +
    t(140, 77, "Web 端切换表格 / 看板 / 日历三种视图", 8, C.muted, 500, "middle"),
    "Notion / Linear 常见的多视图切换按钮组"
  );

  add("z-floating-nav-pill",
    r(28, 12, 224, 72, 12, C.accW, C.line) +
    t(140, 34, "页面内容从胶囊背后滚过", 8.5, C.accI, 600, "middle") +
    r(54, 48, 172, 30, 15, C.card, C.strong, 1.2) +
    pill(60, 52, 52, 22, "首页", C.accW, C.accI, "", 8.5) +
    t(140, 67, "日历", 8.5, C.muted, 600, "middle") +
    t(196, 67, "助手", 8.5, C.muted, 600, "middle"),
    "不贴满屏幕底边、像悬浮胶囊一样浮在内容上的底栏"
  );

  add("z-responsive-drawer",
    r(26, 12, 74, 72, 8, C.card, C.strong) +
    t(36, 28, "≡", 13, C.ink, 700) +
    t(63, 28, "Logo", 8, C.ink, 700, "middle") +
    t(63, 55, "窄屏收起", 8, C.muted, 500, "middle") +
    t(116, 50, "点 ≡ →", 9, C.accI, 700, "middle") +
    r(148, 12, 106, 72, 8, C.card, C.acc, 1.2) +
    r(148, 12, 66, 72, 6, C.elev, C.line) +
    t(160, 30, "首页", 8.5, C.accI, 700) +
    t(160, 48, "文档", 8.5, C.ink, 500) +
    t(160, 66, "价格", 8.5, C.ink, 500),
    "手机窄屏网页把菜单收进左上角「≡」汉堡抽屉"
  );

  // ==================== 3. containers 容器弹窗 (20) ====================
  add("card",
    r(28, 14, 224, 68, 12, C.card, C.strong, 1.2) +
    r(42, 27, 42, 42, 8, C.accW, "") +
    t(63, 52, "图", 11, C.accI, 700, "middle") +
    t(94, 38, "卡片标题（圆角 12–16dp）", 9.5, C.ink, 700) +
    r(94, 46, 120, 6, 3, C.elev, "") +
    pill(94, 57, 44, 14, "标签", C.warmW, C.warm, "", 7.5) +
    t(238, 67, "细描边", 7.5, C.muted, 500, "end"),
    "承载一组相关信息的圆角白底容器"
  );

  add("bottom-sheet",
    r(48, 8, 184, 80, 12, "rgba(0,0,0,.22)", C.strong) +
    r(48, 30, 184, 58, 14, C.card, C.acc, 1.3) +
    r(124, 36, 32, 3.5, 1.7, C.strong, "") +
    t(62, 54, "选择分类（Bottom Sheet）", 9, C.ink, 700) +
    r(62, 62, 74, 18, 6, C.accW, C.acc, 0.9) +
    r(144, 62, 74, 18, 6, C.elev, C.line),
    "从手机底部滑出的半屏抽屉，背景压暗"
  );

  add("drag-handle",
    r(36, 18, 208, 60, 16, C.card, C.strong, 1.2) +
    r(116, 26, 48, 5, 2.5, C.strong, "") +
    ln(140, 34, 140, 48, C.acc, 1.2, 'stroke-dasharray="2 2"') +
    t(140, 61, "宽约 32–40dp · 高 4dp · 提示可下拉关闭", 8.5, C.accI, 700, "middle"),
    "底部抽屉顶部那根居中的灰色小短横条"
  );

  add("scrim",
    r(24, 10, 232, 76, 8, C.card, C.strong) +
    t(60, 48, "底层页面", 8.5, C.muted, 500, "middle") +
    r(24, 10, 232, 76, 8, "rgba(0,0,0,.42)", "") +
    r(76, 24, 128, 48, 10, C.card, C.strong) +
    t(140, 46, "模态弹窗", 9.5, C.ink, 700, "middle") +
    t(140, 61, "周围暗幕即 Scrim", 7.5, C.muted, 500, "middle"),
    "弹窗或抽屉背后那层半透明黑灰蒙层（32–50% 透明度）"
  );

  add("dialog-modal",
    r(28, 8, 224, 80, 8, "rgba(0,0,0,.22)", "") +
    r(54, 14, 172, 68, 14, C.card, C.strong, 1.2) +
    t(70, 33, "删除这条记录？", 10, C.ink, 700) +
    t(70, 49, "删除后无法恢复。", 8, C.muted, 500) +
    pill(122, 58, 42, 18, "取消", C.elev, C.ink, C.line, 8) +
    pill(170, 58, 44, 18, "删除", C.red, C.wh, "", 8),
    "居中打断操作的确认对话框，按钮要写具体动词"
  );

  add("side-drawer",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(30, 22, 100, 12, 3, C.elev, "") +
    r(30, 40, 100, 12, 3, C.elev, "") +
    r(30, 58, 100, 12, 3, C.elev, "") +
    r(144, 10, 116, 76, 8, C.card, C.acc, 1.4) +
    t(156, 28, "详情侧抽屉", 9.5, C.ink, 700) +
    t(248, 28, "×", 11, C.muted, 600, "end") +
    r(156, 38, 92, 8, 3, C.elev, "") +
    r(156, 52, 72, 8, 3, C.elev, "") +
    pill(156, 65, 50, 15, "保存修改", C.acc, C.wh, "", 7.5),
    "Web 端从右侧滑出的详情/编辑面板，不跳走当前列表"
  );

  add("inspector-panel",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    r(32, 22, 118, 52, 6, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(91, 51, "画布选中元素", 8.5, C.accI, 700, "middle") +
    r(162, 10, 98, 76, 6, C.elev, C.line) +
    t(172, 24, "属性 Inspector", 8, C.ink, 700) +
    r(172, 32, 36, 14, 3, C.card, C.line) + t(190, 42, "W 120", 7, C.muted, 600, "middle") +
    r(214, 32, 36, 14, 3, C.card, C.line) + t(232, 42, "H 40", 7, C.muted, 600, "middle") +
    r(172, 52, 78, 14, 3, C.card, C.line) + t(180, 62, "圆角   12px", 7, C.muted, 600) +
    r(172, 70, 78, 10, 3, C.acc, ""),
    "Figma / Xcode 右侧用来调选中对象参数的检查器栏"
  );

  add("popover-flyout",
    r(24, 16, 232, 68, 8, C.bg, C.line) +
    pill(40, 56, 68, 22, "点击触发", C.elev, C.ink, C.strong, 8) +
    r(34, 12, 134, 38, 8, C.card, C.strong, 1.2) +
    `<polygon points="68,50 76,50 72,56" fill="${C.card}" stroke="${C.strong}" stroke-width="1"/>` +
    t(46, 28, "浮层面板 Popover", 8.5, C.ink, 700) +
    t(46, 41, "贴着触发按钮弹出，可交互", 7.5, C.muted, 500),
    "贴在按钮旁边弹出、能点选操作的轻量气泡面板"
  );

  add("tooltip",
    r(36, 14, 208, 68, 8, C.bg, C.line) +
    r(76, 18, 128, 22, 6, C.ink, "") +
    t(140, 32, "搜索 (Ctrl+Shift+F)", 8.5, C.wh, 600, "middle") +
    `<polygon points="136,40 144,40 140,46" fill="${C.ink}"/>` +
    r(124, 48, 32, 26, 7, C.card, C.acc, 1.2) +
    t(140, 65, "⌕", 12, C.accI, 700, "middle"),
    "鼠标悬停在图标上时出现的小黑条说明，不可点击"
  );

  add("dropdown-menu",
    r(32, 10, 216, 76, 8, C.bg, C.line) +
    pill(144, 14, 40, 18, "⋯", C.card, C.ink, C.strong, 10) +
    r(92, 34, 114, 48, 8, C.card, C.strong, 1.2) +
    t(102, 49, "复制链接", 8.5, C.ink, 500) +
    r(96, 53, 106, 14, 4, C.accW, "") +
    t(102, 63, "重命名", 8.5, C.accI, 700) +
    t(102, 76, "删除", 8.5, C.red, 600),
    "点「⋯」或右键弹出的动作菜单列表"
  );

  add("accordion",
    r(28, 10, 224, 76, 8, C.card, C.strong) +
    r(34, 16, 212, 34, 6, C.accW, C.acc, 0.9) +
    t(44, 30, "▾ 已展开：高级设置", 8.5, C.accI, 700) +
    t(52, 44, "折叠面板内部藏着次要详情内容…", 7.5, C.muted, 500) +
    ln(34, 58, 246, 58, C.line, 1) +
    t(44, 74, "▸ 已折叠：常见问答", 8.5, C.ink, 600),
    "点标题原地展开/收起的折叠面板"
  );

  add("surface",
    r(22, 12, 236, 72, 10, C.bg, C.strong) +
    t(32, 26, "Surface 0 背景", 7.5, C.muted, 600) +
    r(38, 30, 204, 46, 10, C.elev, C.strong) +
    t(48, 44, "Surface 1 容器", 7.5, C.ink, 600) +
    r(54, 48, 172, 22, 8, C.card, C.acc, 1.1) +
    t(140, 62, "Surface 2 浮层卡片（靠微色差区分）", 8, C.accI, 700, "middle"),
    "用极浅的明度差区分「底 → 容器 → 卡片」三层表面"
  );

  add("teaching-tip",
    r(24, 12, 232, 72, 8, C.bg, C.line) +
    pill(36, 48, 56, 22, "新功能", C.accW, C.accI, C.acc, 8.5) +
    r(86, 16, 154, 42, 10, C.acc, "") +
    t(98, 33, "点这里可快速切换视图", 8.5, C.wh, 700) +
    t(98, 48, "我知道了", 7.5, C.wh, 500, "start", 'opacity=".85" text-decoration="underline"'),
    "新功能旁首次出现的带箭头引导气泡"
  );

  add("standard-bottom-sheet",
    r(48, 8, 184, 80, 12, C.accW, C.strong) +
    t(140, 32, "底层地图仍可自由拖动缩放", 8.5, C.accI, 600, "middle") +
    r(48, 50, 184, 38, 14, C.card, C.strong, 1.2) +
    r(124, 56, 32, 3.5, 1.7, C.strong, "") +
    t(62, 74, "常驻面板（无暗幕 Scrim）", 8.5, C.ink, 700),
    "不压暗背景、可和地图/列表同时交互的常驻底部面板"
  );

  add("mini-player",
    r(36, 12, 208, 72, 12, C.card, C.strong) +
    t(140, 30, "主列表区域", 8, C.muted, 500, "middle") +
    r(44, 42, 192, 26, 8, C.elev, C.acc, 1) +
    r(50, 47, 16, 16, 4, C.acc, "") +
    t(74, 58, "正在播放 · 歌曲名", 8.5, C.ink, 700) +
    t(224, 58, "▶  ≡", 9, C.accI, 700, "end") +
    ln(48, 67, 160, 67, C.acc, 2) +
    t(140, 79, "常驻在底栏正上方", 7.5, C.muted, 500, "middle"),
    "浮在底栏上方、跨页面保持可见的迷你控制条"
  );

  add("bottom-panel-dock",
    r(20, 10, 240, 76, 8, C.card, C.strong) +
    t(140, 32, "代码编辑区", 9, C.muted, 500, "middle") +
    r(20, 48, 240, 38, 6, C.elev, C.acc, 1.2) +
    t(32, 60, "问题  输出  终端", 8, C.ink, 700) +
    ln(90, 63, 114, 63, C.acc, 2) +
    t(32, 76, "$ npm run dev  →  ready in 240ms", 8, C.accI, 600),
    "VS Code / DevTools 停靠在底部的终端或调试面板"
  );

  add("window-sheet-macos",
    r(24, 10, 232, 76, 8, C.card, C.strong) +
    r(24, 10, 232, 18, 6, C.elev, C.line) +
    c(36, 19, 3.5, "#E05246") + c(46, 19, 3.5, "#E8AE3B") + c(56, 19, 3.5, "#4BAE4F") +
    r(64, 28, 152, 46, 8, C.card, C.acc, 1.3) +
    t(140, 46, "附着窗口滑出的保存表单", 8.5, C.ink, 700, "middle") +
    pill(160, 54, 42, 14, "存储", C.acc, C.wh, "", 7.5),
    "macOS 专属：从窗口标题栏下方滑出并绑定该窗口的表单"
  );

  add("z-stepper-panel",
    r(20, 12, 240, 72, 8, C.card, C.strong) +
    r(30, 22, 92, 52, 6, C.elev, C.line) +
    t(76, 51, "文件列表", 8.5, C.muted, 600, "middle") +
    r(132, 18, 118, 60, 8, C.card, C.acc, 1.3) +
    r(142, 28, 98, 28, 4, C.accW, "") +
    t(191, 45, "快速预览窗格", 8.5, C.accI, 700, "middle") +
    t(191, 68, "按空格键弹出 / 关闭", 7.5, C.muted, 500, "middle"),
    "不离开列表、快速放大看图或看文件的预览窗格"
  );

  add("z-modal-sheet-detent",
    r(22, 10, 68, 76, 10, C.elev, C.strong) +
    r(22, 62, 68, 24, 8, C.card, C.acc, 1.1) +
    t(56, 77, "小档 25%", 7.5, C.accI, 700, "middle") +
    r(106, 10, 68, 76, 10, C.elev, C.strong) +
    r(106, 42, 68, 44, 8, C.card, C.acc, 1.1) +
    t(140, 66, "半屏 50%", 7.5, C.accI, 700, "middle") +
    r(190, 10, 68, 76, 10, C.elev, C.strong) +
    r(190, 20, 68, 66, 8, C.card, C.acc, 1.1) +
    t(224, 54, "全屏 90%", 7.5, C.accI, 700, "middle"),
    "底部抽屉允许停靠的几档高度（Detents）"
  );

  add("z-action-sheet-dest",
    r(46, 8, 188, 80, 12, "rgba(0,0,0,.22)", "") +
    r(54, 18, 172, 42, 10, C.card, C.strong) +
    t(140, 34, "保存副本", 8.5, C.ink, 500, "middle") +
    ln(62, 40, 218, 40, C.line, 0.8) +
    t(140, 53, "删除照片（危险操作标红）", 8.5, C.red, 700, "middle") +
    r(54, 65, 172, 18, 9, C.card, C.strong) +
    t(140, 77, "取消", 8.5, C.ink, 700, "middle"),
    "危险操作标红、取消按钮单独隔开的操作选择表"
  );

  // ==================== 4. inputs 输入选择 (16) ====================
  add("filter-chip",
    pill(22, 30, 52, 26, "✓ 全部", C.acc, C.wh, "", 8.5) +
    pill(82, 30, 56, 26, "烘焙面包", C.card, C.ink, C.strong, 8.5) +
    pill(146, 30, 56, 26, "饮品乳品", C.card, C.ink, C.strong, 8.5) +
    pill(210, 30, 48, 26, "零食", C.card, C.ink, C.strong, 8.5) +
    t(140, 74, "实心选中 · 描边未选 · 点一下切换筛选", 8, C.muted, 500, "middle"),
    "列表上方用来快速过滤条件的胶囊标签"
  );

  add("assist-chip",
    pill(22, 28, 114, 28, "✦ 今天哪些要下架?", C.card, C.accI, C.acc, 8.5) +
    pill(144, 28, 114, 28, "✦ 盘点烘焙库存", C.card, C.accI, C.acc, 8.5) +
    t(140, 74, "点一下直接触发动作或填入提问", 8, C.muted, 500, "middle"),
    "AI 欢迎页或邮件底部的快捷建议胶囊"
  );

  add("input-chip",
    r(22, 26, 236, 36, 10, C.card, C.strong, 1.2) +
    pill(30, 33, 66, 22, "张三 ×", C.accW, C.accI, "", 8.5) +
    pill(102, 33, 66, 22, "李四 ×", C.accW, C.accI, "", 8.5) +
    t(178, 47, "继续输入…", 8.5, C.soft, 500) +
    t(140, 78, "带 × 可移除的收件人 / 已选条件标签", 8, C.muted, 500, "middle"),
    "输入框内已经变成标签、点 × 可删掉的胶囊"
  );

  add("search-bar",
    r(22, 24, 236, 36, 18, C.card, C.strong, 1.2) +
    t(38, 46, "⌕", 12, C.muted, 700) +
    t(54, 46, "搜品名、条码或软件名…", 9, C.soft, 500) +
    r(226, 33, 20, 18, 5, C.elev, C.line) +
    t(236, 45, "/", 8.5, C.muted, 700, "middle") +
    t(140, 78, "高度 36–44dp · 左侧放大镜 · 右侧清空/快捷键", 8, C.muted, 500, "middle"),
    "顶部胶囊形检索框，紧凑高度不抢内容区空间"
  );

  add("text-field",
    t(34, 26, "商品名称", 8, C.accI, 700) +
    r(28, 32, 224, 34, 8, C.card, C.acc, 1.6) +
    t(40, 52, "桃李酵母面包|", 9.5, C.ink, 500) +
    t(34, 79, "辅助说明：支持输入简称或全称", 7.5, C.muted, 500),
    "单行/多行文本输入框，聚焦时描边高亮主色"
  );

  add("stepper",
    r(76, 26, 128, 36, 18, C.card, C.strong, 1.2) +
    ln(118, 28, 118, 60, C.line, 1) +
    ln(162, 28, 162, 60, C.line, 1) +
    t(97, 49, "−", 14, C.ink, 700, "middle") +
    t(140, 48, "12", 11.5, C.ink, 700, "middle") +
    t(183, 49, "+", 14, C.accI, 700, "middle") +
    t(140, 79, "「−  等宽数字  +」适合小范围改数量", 8, C.muted, 500, "middle"),
    "购物车与库存卡片常用的「− 数量 +」步进器"
  );

  add("switch-toggle",
    // 开
    r(46, 28, 62, 32, 16, C.acc, "") +
    c(92, 44, 12, C.wh) +
    t(77, 75, "已开启 ON", 8.5, C.accI, 700, "middle") +
    // 关
    r(172, 28, 62, 32, 16, C.elev, C.strong, 1.2) +
    c(188, 44, 12, C.card, C.strong, 0.8) +
    t(203, 75, "已关闭 OFF", 8.5, C.muted, 600, "middle"),
    "即时生效的二元开关，不要把开关做成需要再点保存"
  );

  add("checkbox-radio",
    // Checkbox
    r(36, 24, 18, 18, 4, C.acc, "") + t(45, 36, "✓", 10, C.wh, 700, "middle") +
    t(62, 36, "多选框 Checkbox", 9, C.ink, 600) +
    r(36, 52, 18, 18, 4, C.card, C.strong, 1.3) +
    t(62, 64, "可同时选多项", 8.5, C.muted, 500) +
    ln(144, 18, 144, 78, C.line, 1) +
    // Radio
    c(168, 33, 9, C.card, C.acc, 2) + c(168, 33, 4.5, C.acc) +
    t(184, 36, "单选 Radio", 9, C.ink, 600) +
    c(168, 61, 9, C.card, C.strong, 1.4) +
    t(184, 64, "互斥多选一", 8.5, C.muted, 500),
    "方形 Checkbox 可多选，圆形 Radio 只能选一个"
  );

  add("slider",
    r(36, 40, 208, 6, 3, C.elev, "") +
    r(36, 40, 128, 6, 3, C.acc, "") +
    c(164, 43, 11, C.card, C.acc, 2.5) +
    pill(144, 16, 40, 18, "62%", C.ink, C.wh, "", 8) +
    t(36, 68, "0", 8, C.muted, 600) +
    t(244, 68, "100", 8, C.muted, 600, "end"),
    "拖动圆点在连续区间内调节音量、亮度或进度"
  );

  add("date-time-picker",
    r(40, 10, 200, 76, 10, C.card, C.strong) +
    t(54, 27, "2026年 12月", 9, C.ink, 700) +
    t(226, 27, "‹  ›", 10, C.muted, 700, "end") +
    t(62, 43, "18", 8, C.muted, 500, "middle") +
    t(94, 43, "19", 8, C.muted, 500, "middle") +
    c(126, 40, 10, C.acc) + t(126, 43, "20", 8, C.wh, 700, "middle") +
    t(158, 43, "21", 8, C.ink, 600, "middle") +
    t(190, 43, "22", 8, C.ink, 600, "middle") +
    r(54, 58, 172, 20, 6, C.elev, C.line) +
    t(140, 71, "提醒时间：21:00", 8.5, C.accI, 700, "middle"),
    "选择到期日期与提醒钟点的日历/滚轮控件"
  );

  add("combobox",
    r(36, 10, 208, 26, 7, C.card, C.acc, 1.3) +
    t(48, 26, "main", 9, C.ink, 600) +
    t(232, 26, "▾", 9, C.muted, 700, "end") +
    r(36, 39, 208, 48, 7, C.card, C.strong) +
    r(40, 43, 200, 18, 4, C.accW, "") +
    t(48, 55, "✓ main（当前分支）", 8.5, C.accI, 700) +
    t(48, 74, "feat/ui-glossary", 8.5, C.ink, 500),
    "既能输入关键字过滤，又能从下拉里点选的组合框"
  );

  add("inline-edit",
    t(34, 24, "平时是普通文字：", 8, C.muted, 500) +
    t(120, 24, "页面标题", 9.5, C.ink, 700) +
    t(34, 42, "点击/双击原地变成输入框：", 8, C.muted, 500) +
    r(34, 48, 162, 26, 6, C.card, C.acc, 1.5) +
    t(44, 64, "新页面标题|", 9.5, C.ink, 600) +
    pill(204, 51, 44, 20, "Enter", C.elev, C.muted, C.strong, 7.5),
    "无需弹窗，点一下文字原地变成输入框直接改"
  );

  add("radio-card-grid",
    r(24, 16, 110, 64, 10, C.accW, C.acc, 1.6) +
    c(120, 29, 7, C.acc) + t(120, 32, "✓", 8, C.wh, 700, "middle") +
    t(36, 42, "烘焙面包", 9.5, C.accI, 700) +
    t(36, 59, "13 种 · 已选中", 8, C.accI, 600) +
    r(146, 16, 110, 64, 10, C.card, C.strong, 1) +
    c(242, 29, 7, C.card, C.strong, 1.2) +
    t(158, 42, "饮品乳品", 9.5, C.ink, 600) +
    t(158, 59, "6 种", 8, C.muted, 500),
    "把单选项做成带大热区和说明的双列卡片网格"
  );

  add("filter-bar-table",
    r(18, 22, 244, 34, 8, C.card, C.strong) +
    r(26, 29, 92, 20, 6, C.elev, C.line) +
    t(34, 42, "⌕ 搜索…", 8, C.soft, 500) +
    pill(124, 29, 44, 20, "状态 ▾", C.card, C.ink, C.strong, 7.5) +
    pill(173, 29, 40, 20, "排序", C.card, C.ink, C.strong, 7.5) +
    pill(218, 29, 36, 20, "导出", C.acc, C.wh, "", 7.5) +
    t(140, 74, "紧贴在表格正上方的筛选与操作条", 8, C.muted, 500, "middle"),
    "数据表格上方集合搜索、筛选、排序与导出的工具条"
  );

  add("chip-group-overflow",
    r(20, 22, 240, 36, 8, C.bg, C.line) +
    pill(28, 29, 42, 22, "全部", C.acc, C.wh, "", 8) +
    pill(76, 29, 46, 22, "推荐", C.card, C.ink, C.strong, 8) +
    pill(128, 29, 46, 22, "热榜", C.card, C.ink, C.strong, 8) +
    pill(180, 29, 46, 22, "视频", C.card, C.ink, C.strong, 8) +
    r(232, 29, 24, 22, 11, C.card, C.strong) +
    t(252, 43, "→", 9, C.muted, 700, "end") +
    t(140, 74, "放不下时横滑（别换行叠成三排）", 8, C.muted, 500, "middle"),
    "单行横向滚动的筛选芯片条，右侧留半截暗示可滑"
  );

  add("z-multi-select-dropdown",
    r(36, 10, 208, 24, 6, C.card, C.acc, 1.2) +
    t(46, 25, "标签：已选 2 项", 8.5, C.accI, 700) +
    t(232, 25, "▾", 9, C.muted, 700, "end") +
    r(36, 36, 208, 52, 6, C.card, C.strong) +
    r(46, 43, 12, 12, 3, C.acc, "") + t(52, 52, "✓", 8, C.wh, 700, "middle") + t(66, 52, "紧急", 8.5, C.ink, 600) +
    r(46, 59, 12, 12, 3, C.acc, "") + t(52, 68, "✓", 8, C.wh, 700, "middle") + t(66, 68, "待复核", 8.5, C.ink, 600) +
    r(46, 74, 12, 12, 3, C.card, C.strong, 1) + t(66, 83, "已完成", 8.5, C.muted, 500),
    "一次勾选多个条件的下拉筛选菜单"
  );

  // ==================== 5. actions 按钮操作 (11) ====================
  add("fab",
    r(28, 12, 224, 72, 12, C.card, C.strong) +
    r(40, 22, 120, 10, 5, C.elev, "") +
    r(40, 38, 100, 10, 5, C.elev, "") +
    r(40, 54, 130, 10, 5, C.elev, "") +
    r(162, 48, 78, 28, 14, C.warm, "") +
    t(201, 65, "+ 拍照入库", 8.5, C.wh, 700, "middle"),
    "浮在页面右下角、全屏唯一的核心新建操作按钮"
  );

  add("button-hierarchy",
    pill(18, 30, 58, 26, "主按钮", C.acc, C.wh, "", 8.5) +
    pill(83, 30, 58, 26, "次按钮", C.elev, C.ink, C.line, 8.5) +
    pill(148, 30, 58, 26, "描边", C.card, C.accI, C.acc, 8.5) +
    t(236, 46, "文字按钮", 9, C.accI, 700, "middle") +
    t(47, 73, "实心强调", 7.5, C.muted, 500, "middle") +
    t(112, 73, "浅底次级", 7.5, C.muted, 500, "middle") +
    t(177, 73, "轻描边", 7.5, C.muted, 500, "middle") +
    t(236, 73, "最弱权重", 7.5, C.muted, 500, "middle"),
    "一屏最好只有一个实心主按钮，其余降级以保持主次"
  );

  add("trailing-action-pill",
    r(24, 22, 232, 48, 10, C.card, C.strong) +
    t(140, 50, "2026年12月", 10.5, C.ink, 700, "middle") +
    pill(194, 34, 52, 24, "回今天", C.accW, C.accI, C.acc, 8.5) +
    t(140, 84, "顶栏右上角放高频复位/跳转胶囊", 8, C.muted, 500, "middle"),
    "顶栏最右侧的胶囊形快捷按钮（如「回今天」「已下架」）"
  );

  add("icon-button",
    r(42, 24, 40, 40, 8, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(62, 48, "⌕", 14, C.ink, 700, "middle") +
    r(120, 24, 40, 40, 8, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(140, 48, "↗", 13, C.ink, 700, "middle") +
    r(198, 24, 40, 40, 8, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(218, 48, "⋯", 14, C.ink, 700, "middle") +
    t(140, 80, "图标本身 24dp，虚线可点区至少 48dp", 8, C.muted, 500, "middle"),
    "纯图标按钮必须配读屏标签和足够大的点击热区"
  );

  add("command-palette",
    r(36, 8, 208, 80, 10, C.card, C.acc, 1.5) +
    r(44, 16, 192, 22, 6, C.elev, C.line) +
    t(54, 30, "⌘K  输入命令或跳转…", 8.5, C.muted, 500) +
    r(44, 44, 192, 18, 4, C.accW, "") +
    t(54, 56, "新建页面", 8.5, C.accI, 700) +
    t(226, 56, "⌘N", 7.5, C.accI, 600, "end") +
    t(54, 76, "切换深色主题", 8.5, C.ink, 500) +
    t(226, 76, "⌘⇧D", 7.5, C.muted, 600, "end"),
    "按 ⌘K / Ctrl+K 唤出的键盘命令搜索面板"
  );

  add("toolbar-command-bar",
    r(18, 22, 244, 36, 8, C.elev, C.strong) +
    pill(26, 28, 44, 24, "+ 新建", C.acc, C.wh, "", 8) +
    ln(78, 28, 78, 52, C.strong, 0.8) +
    t(98, 43, "B", 10, C.ink, 700, "middle") +
    t(118, 43, "I", 10, C.ink, 600, "middle", 'font-style="italic"') +
    t(140, 43, "U", 10, C.ink, 600, "middle", 'text-decoration="underline"') +
    ln(156, 28, 156, 52, C.strong, 0.8) +
    t(186, 43, "排序 ▾", 8.5, C.ink, 600, "middle") +
    t(234, 43, "导出", 8.5, C.ink, 600, "middle") +
    t(140, 76, "按功能分组的一排常用命令按钮", 8, C.muted, 500, "middle"),
    "桌面或编辑器上方集中放操作按钮的工具栏"
  );

  add("bulk-action-bar",
    r(20, 12, 240, 32, 8, C.acc, "") +
    t(34, 31, "已选 3 项", 9, C.wh, 700) +
    t(148, 31, "归档", 8.5, C.wh, 600, "middle") +
    t(188, 31, "导出", 8.5, C.wh, 600, "middle") +
    t(228, 31, "删除", 8.5, "#FFD1CE", 700, "middle") +
    r(26, 52, 12, 12, 3, C.acc, "") + r(46, 54, 160, 8, 4, C.elev, "") +
    r(26, 70, 12, 12, 3, C.acc, "") + r(46, 72, 130, 8, 4, C.elev, ""),
    "勾选多条记录后浮现的批量操作栏"
  );

  add("text-link-chevron",
    r(36, 24, 208, 42, 10, C.card, C.strong) +
    t(52, 49, "导出日历", 9.5, C.accI, 700) +
    t(100, 49, "›", 13, C.accI, 700) +
    ln(140, 32, 140, 58, C.line, 1) +
    t(156, 49, "查看全部", 9.5, C.muted, 600) +
    t(226, 49, "›", 13, C.muted, 700),
    "末尾带右箭头「›」的轻量级跳转链接"
  );

  add("floating-toolbar",
    r(44, 16, 192, 28, 14, C.ink, "") +
    t(66, 33, "B", 10, C.wh, 700, "middle") +
    t(92, 33, "I", 10, C.wh, 600, "middle", 'font-style="italic"') +
    t(124, 33, "链接", 8.5, C.wh, 600, "middle") +
    t(164, 33, "高亮", 8.5, C.wh, 600, "middle") +
    t(204, 33, "评论", 8.5, C.wh, 600, "middle") +
    r(54, 52, 172, 22, 4, C.accW, "") +
    t(140, 66, "这是一段被选中的正文文字", 8.5, C.accI, 600, "middle"),
    "选中文字或图形后在旁边浮出的上下文工具条"
  );

  add("z-overflow-menu",
    r(30, 14, 220, 32, 8, C.card, C.strong) +
    pill(40, 20, 40, 20, "编辑", C.elev, C.ink, C.line, 8) +
    pill(86, 20, 40, 20, "分享", C.elev, C.ink, C.line, 8) +
    r(210, 20, 30, 20, 6, C.accW, C.acc, 1) +
    t(225, 33, "⋯", 11, C.accI, 700, "middle") +
    r(156, 48, 84, 38, 8, C.card, C.strong) +
    t(166, 63, "导出 PDF", 8, C.ink, 500) +
    t(166, 78, "删除", 8, C.red, 600),
    "把低频操作收进「⋯ / ⋮」避免按钮挤满一整排"
  );

  add("z-loading-button",
    pill(24, 30, 88, 30, "确认提交", C.acc, C.wh, "", 9) +
    t(140, 48, "→", 13, C.muted, 700, "middle") +
    r(166, 30, 90, 30, 15, C.acc, "", 0, 'opacity=".65"') +
    c(185, 45, 5.5, "none", C.wh, 1.8) +
    t(218, 48, "提交中…", 8.5, C.wh, 700, "middle") +
    t(140, 79, "点击后立刻禁用 + 转圈，防止连点重复提交", 8, C.muted, 500, "middle"),
    "提交请求期间显示转圈并禁用点击的按钮态"
  );

  // ==================== 6. data 列表数据 (15) ====================
  add("list-item",
    r(20, 18, 240, 56, 10, C.card, C.strong, 1.2) +
    r(32, 28, 36, 36, 8, C.accW, "") +
    t(50, 50, "图", 10, C.accI, 700, "middle") +
    t(78, 41, "主标题 headline", 9.5, C.ink, 700) +
    t(78, 57, "副标题 supporting text · 2026-12-21", 7.5, C.muted, 500) +
    pill(208, 36, 40, 20, "操作 ›", C.elev, C.ink, C.strong, 7.5) +
    t(140, 86, "左图 · 中主副标题 · 右徽章或操作（四槽位）", 7.5, C.muted, 500, "middle"),
    "标准列表行：左侧槽位 + 标题副标题 + 右侧操作"
  );

  add("data-table",
    r(18, 12, 244, 72, 8, C.card, C.strong) +
    r(18, 12, 244, 22, 6, C.elev, C.line) +
    t(30, 26, "名称", 8, C.muted, 700) +
    t(140, 26, "状态", 8, C.muted, 700, "middle") +
    t(248, 26, "金额 ↓", 8, C.muted, 700, "end") +
    ln(18, 58, 262, 58, C.line, 0.8) +
    t(30, 49, "订单 #1024", 8, C.ink, 600) +
    pill(120, 39, 40, 14, "已付款", C.grnW, C.grn, "", 7) +
    t(248, 49, "¥128.00", 8, C.ink, 600, "end") +
    t(30, 72, "订单 #1025", 8, C.ink, 600) +
    pill(120, 62, 40, 14, "待处理", C.ambW, C.amb, "", 7) +
    t(248, 72, "¥64.50", 8, C.ink, 600, "end"),
    "文字左对齐、数字右对齐等宽、带状态列的数据表"
  );

  add("tree-view",
    r(36, 8, 208, 80, 8, C.card, C.strong) +
    t(50, 25, "▾ 📁 src/", 8.5, C.ink, 700) +
    t(68, 42, "▾ 📁 components/", 8.5, C.ink, 600) +
    r(80, 49, 150, 15, 4, C.accW, "") +
    t(86, 59, "📄 Button.tsx", 8, C.accI, 700) +
    t(68, 76, "▸ 📄 index.html", 8.5, C.muted, 500),
    "带缩进和展开/收起三角箭头的树形目录"
  );

  add("calendar-grid",
    r(28, 8, 224, 80, 10, C.card, C.strong) +
    t(48, 22, "一  二  三  四  五  六  日", 8, C.muted, 600) +
    t(54, 41, "30", 8, C.soft, 400, "middle") +
    t(84, 41, "1", 8.5, C.ink, 600, "middle") +
    r(104, 29, 22, 22, 5, C.redW, "") + t(115, 42, "2", 8.5, C.red, 700, "middle") + c(115, 47, 1.8, C.red) +
    t(146, 41, "3", 8.5, C.ink, 600, "middle") +
    r(166, 29, 22, 22, 5, C.ambW, "") + t(177, 42, "4", 8.5, C.amb, 700, "middle") + c(177, 47, 1.8, C.amb) +
    t(208, 41, "5", 8.5, C.ink, 600, "middle") +
    t(236, 41, "6", 8.5, C.ink, 600, "middle") +
    c(115, 68, 10, C.acc) + t(115, 71, "今天", 6.5, C.wh, 700, "middle") +
    r(135, 57, 22, 22, 5, C.bluW, "") + t(146, 70, "10", 8.5, C.blu, 700, "middle") + c(146, 75, 1.8, C.blu) +
    t(236, 70, "1", 8, C.soft, 400, "middle"),
    "7 列月历网格：跨月灰显、今天实心圆、状态浅底色块"
  );

  add("event-dot",
    r(36, 22, 48, 48, 10, C.redW, C.red, 1.1) +
    t(60, 44, "21", 11, C.red, 700, "middle") +
    c(60, 57, 3.2, C.red) +
    r(116, 22, 48, 48, 10, C.ambW, C.amb, 1.1) +
    t(140, 44, "22", 11, C.amb, 700, "middle") +
    c(140, 57, 3.2, C.amb) +
    r(196, 22, 48, 48, 10, C.bluW, C.blu, 1.1) +
    t(220, 44, "23", 11, C.blu, 700, "middle") +
    c(220, 57, 3.2, C.blu) +
    t(140, 84, "浅底色块 + 加粗数字 + 5–6dp 高饱和圆点", 7.5, C.muted, 500, "middle"),
    "日历格子底部标记事件类型的小圆点（三层语义强化）"
  );

  add("carousel",
    r(18, 16, 44, 54, 8, C.elev, C.line) +
    r(70, 12, 140, 62, 10, C.accW, C.acc, 1.4) +
    t(140, 46, "主推横滑卡片", 9.5, C.accI, 700, "middle") +
    r(218, 16, 44, 54, 8, C.elev, C.line) +
    c(126, 84, 3, C.acc) + c(140, 84, 2.5, C.strong) + c(154, 84, 2.5, C.strong),
    "左右露出一点点下一张，暗示可横滑的轮播卡片"
  );

  add("kpi-stat-card",
    r(24, 14, 108, 68, 10, C.card, C.strong) +
    t(36, 30, "今日收入", 8, C.muted, 600) +
    t(36, 54, "¥12,480", 15, C.ink, 700) +
    pill(36, 61, 44, 14, "↑ 12.4%", C.grnW, C.grn, "", 7) +
    r(148, 14, 108, 68, 10, C.card, C.strong) +
    t(160, 30, "待下架批次", 8, C.muted, 600) +
    t(160, 54, "3", 15, C.red, 700) +
    t(176, 54, "批", 9, C.muted, 600),
    "仪表盘大号数字摘要卡：标签 + 等宽大数字 + 趋势"
  );

  // ★ 用户重点点名的「对话气泡」精细解剖图！
  add("chat-bubble",
    // 左：AI 回答气泡（对称 16dp 圆角 + 头像 + 思考胶囊）
    c(26, 22, 8.5, C.warm) + t(26, 25, "期", 7.5, C.wh, 700, "middle") +
    r(40, 10, 138, 42, 12, C.card, C.strong, 1.1) +
    pill(48, 15, 56, 12, "已思考 2 秒 ▸", C.elev, C.muted, "", 6.5) +
    t(48, 40, "AI 气泡：左对齐 · 四角对称", 7.5, C.ink, 600) +
    // 右：用户发送气泡（主色填充 · 靠右）
    r(132, 57, 132, 24, 12, C.acc, "") +
    t(198, 72, "我发的消息：右对齐 · 主色", 7.5, C.wh, 700, "middle") +
    // 标注
    t(40, 69, "16dp 圆角", 7, C.accI, 700) +
    t(40, 79, "14×10dp 内边距", 6.5, C.muted, 500),
    "对称圆角无尖尾（iMessage/现代AI常用）；改风格时点名圆角、内边距与左右对齐"
  );

  add("avatar-group",
    c(88, 44, 16, C.accW, C.card, 2) + t(88, 48, "A", 10, C.accI, 700, "middle") +
    c(112, 44, 16, C.warmW, C.card, 2) + t(112, 48, "B", 10, C.warm, 700, "middle") +
    c(136, 44, 16, C.bluW, C.card, 2) + t(136, 48, "C", 10, C.blu, 700, "middle") +
    c(160, 44, 16, C.elev, C.card, 2) + t(160, 48, "+4", 9, C.ink, 700, "middle") +
    t(140, 78, "白色描边圈让叠放头像彼此清晰分离", 8, C.muted, 500, "middle"),
    "带白边叠放的协作人员头像组"
  );

  add("thumbnail",
    r(34, 18, 56, 56, 10, C.accW, C.strong) +
    t(62, 49, "1:1", 10, C.accI, 700, "middle") +
    r(114, 24, 78, 44, 8, C.warmW, C.strong) +
    t(153, 49, "16:9", 10, C.warm, 700, "middle") +
    c(228, 46, 24, C.bluW, C.strong, 1) +
    t(228, 49, "头像", 8.5, C.blu, 700, "middle") +
    t(62, 86, "商品方图", 7.5, C.muted, 500, "middle") +
    t(153, 86, "视频封面", 7.5, C.muted, 500, "middle") +
    t(228, 86, "圆形裁切", 7.5, C.muted, 500, "middle"),
    "固定宽高比的缩略图预览（常用 1:1 / 16:9 / 圆形）"
  );

  add("code-block",
    r(24, 12, 232, 72, 10, "#1E2228", C.strong) +
    t(36, 27, "kotlin", 7.5, "#9BA6B2", 600) +
    r(212, 17, 34, 15, 4, "#313742", "") +
    t(229, 27, "复制", 7, "#E6EDF3", 600, "middle") +
    ln(24, 34, 256, 34, "#313742", 1) +
    t(36, 51, "val radius = 16.dp", 8.5, "#7DD3FC", 500) +
    t(36, 68, "RoundedCornerShape(radius)", 8.5, "#86EFAC", 500),
    "等宽字体代码框：顶部显示语言名与右上角复制按钮"
  );

  add("virtual-list",
    r(36, 8, 92, 80, 8, C.elev, C.line, 1, 'stroke-dasharray="3 2"') +
    t(82, 24, "屏幕外 1–99", 7, C.soft, 500, "middle") +
    r(42, 30, 80, 34, 5, C.accW, C.acc, 1.3) +
    t(82, 50, "可视区 100–106", 7.5, C.accI, 700, "middle") +
    t(82, 79, "屏幕外 107–9999", 7, C.soft, 500, "middle") +
    t(198, 42, "只渲染屏幕里那几行", 8.5, C.ink, 700, "middle") +
    t(198, 56, "一万条记录也不卡顿", 8, C.muted, 500, "middle"),
    "按需渲染视口内元素的虚拟长列表（LazyColumn）"
  );

  add("infinite-scroll-sentinel",
    r(48, 8, 184, 80, 10, C.card, C.strong) +
    r(60, 16, 160, 14, 4, C.elev, "") +
    r(60, 36, 160, 14, 4, C.elev, "") +
    r(60, 56, 160, 10, 4, C.accW, C.acc, 1, 'stroke-dasharray="3 2"') +
    t(140, 64, "底部哨兵 / 滚底锚点", 7, C.accI, 700, "middle") +
    t(140, 81, "滚到这里 → 触发加载或贴底", 7.5, C.muted, 500, "middle"),
    "放在列表最末尾的隐形锚点，用于触底加载或聊天跟底"
  );

  add("z-pin-to-top",
    r(36, 10, 208, 76, 10, C.card, C.strong) +
    t(48, 25, "📌 今天要下架（置顶组）", 8, C.red, 700) +
    r(46, 30, 188, 18, 5, C.redW, C.red, 0.8) +
    t(54, 42, "桃李酵母面包 · 明天到期", 8, C.ink, 600) +
    t(48, 61, "更晚批次（普通组）", 7.5, C.muted, 600) +
    r(46, 65, 188, 16, 5, C.elev, "") +
    t(54, 76, "纯珍杏仁露 · 7 天后到期", 7.5, C.muted, 500),
    "把最急、最常看的项单独置顶排在列表最上方"
  );

  add("z-table-sticky-col",
    r(22, 16, 236, 64, 8, C.card, C.strong) +
    r(22, 16, 74, 64, 6, C.accW, C.acc, 1.3) +
    t(59, 32, "冻结首列", 8, C.accI, 700, "middle") +
    t(59, 50, "商品 A", 8, C.ink, 600, "middle") +
    t(59, 68, "商品 B", 8, C.ink, 600, "middle") +
    t(178, 32, "← 横向滚动列 →", 8, C.muted, 600, "middle") +
    t(130, 50, "12", 8, C.muted, 500, "middle") + t(178, 50, "¥18", 8, C.muted, 500, "middle") + t(226, 50, "正常", 8, C.muted, 500, "middle") +
    t(130, 68, "3", 8, C.muted, 500, "middle") + t(178, 68, "¥24", 8, C.muted, 500, "middle") + t(226, 68, "临期", 8, C.muted, 500, "middle"),
    "宽表左右滚动时，最左边的名称列固定不动"
  );

  // ==================== 7. feedback 反馈状态 (21) ====================
  add("badge-pill",
    pill(24, 24, 62, 22, "● 已过期", C.redW, C.red, "", 8.5) +
    pill(94, 24, 58, 22, "● 到期", C.ambW, C.amb, "", 8.5) +
    pill(160, 24, 54, 22, "● 提醒", C.bluW, C.blu, "", 8.5) +
    r(224, 24, 26, 22, 11, C.red, "") +
    t(237, 38, "99", 8.5, C.wh, 700, "middle") +
    t(140, 72, "浅底深字语义胶囊（左） · 红点数字角标（右）", 8, C.muted, 500, "middle"),
    "状态标签用「高饱和文字/圆点 + 同色极浅底」最清晰"
  );

  add("snackbar-toast",
    r(28, 12, 224, 72, 12, C.card, C.strong) +
    t(140, 34, "主页面内容（不会被弹窗打断）", 8.5, C.muted, 500, "middle") +
    r(44, 50, 192, 26, 13, C.ink, "") +
    t(58, 66, "✓ 已下架 · 2 秒后自动消失", 8.5, C.wh, 600) +
    t(224, 66, "撤销", 8.5, "#7DD3FC", 700, "end"),
    "底部短暂浮出并自动消失的轻提示胶囊（可带撤销）"
  );

  add("banner-infobar",
    r(22, 16, 236, 42, 8, C.ambW, C.amb, 1.1) +
    t(34, 34, "⚠ 当前处于离线模式，数据将在联网后同步", 8.5, C.amb, 700) +
    t(34, 48, "比 Toast 持久，不会自动消失", 7.5, C.muted, 500) +
    t(246, 41, "×", 11, C.amb, 700, "end") +
    t(140, 78, "常驻页顶的黄/红/蓝信息横幅", 8, C.muted, 500, "middle"),
    "重要但无需模态打断的页内持久提醒横幅"
  );

  add("empty-state",
    r(36, 8, 208, 80, 10, C.card, C.strong) +
    c(140, 30, 12, C.elev, C.line) +
    t(140, 34, "○", 12, C.soft, 600, "middle") +
    t(140, 54, "暂时没有匹配的商品", 9, C.ink, 700, "middle") +
    pill(104, 62, 72, 18, "清空筛选", C.acc, C.wh, "", 8),
    "空白时放「图标 + 一句原因 + 一个引导按钮」，别留白屏"
  );

  add("skeleton",
    r(28, 12, 224, 72, 10, C.card, C.strong) +
    r(42, 24, 44, 44, 8, C.elev, "") +
    r(96, 26, 118, 11, 5, C.elev, "") +
    r(96, 44, 140, 8, 4, C.elev, "") +
    r(96, 58, 88, 8, 4, C.elev, "") +
    t(242, 76, "加载占位 shimmer", 7, C.soft, 600, "end"),
    "数据回来前按真实布局先画的灰色骨架占位块"
  );

  add("progress-indicator",
    // 环形
    c(72, 42, 16, "none", C.elev, 4) +
    `<path d="M72 26 A16 16 0 0 1 88 42" fill="none" stroke="${C.acc}" stroke-width="4" stroke-linecap="round"/>` +
    t(72, 76, "不定进度 Spinner", 7.5, C.muted, 600, "middle") +
    // 条形
    r(134, 38, 116, 8, 4, C.elev, "") +
    r(134, 38, 76, 8, 4, C.acc, "") +
    t(192, 59, "65%", 8.5, C.accI, 700, "middle") +
    t(192, 76, "确定进度条 Linear", 7.5, C.muted, 600, "middle"),
    "不知道还要多久用转圈；知道百分比用条形进度条"
  );

  add("error-state",
    r(36, 10, 208, 76, 10, C.redW, C.red, 1.1) +
    c(140, 30, 11, C.red) + t(140, 34, "!", 11, C.wh, 700, "middle") +
    t(140, 52, "网络加载失败，请检查连接后重试", 8.5, C.red, 700, "middle") +
    pill(108, 60, 64, 18, "点击重试", C.card, C.red, C.red, 8),
    "报错时说清原因并给出直接可点的「重试」出口"
  );

  add("notification-shade-card",
    r(28, 16, 224, 62, 14, C.card, C.strong, 1.2) +
    r(40, 27, 24, 24, 6, C.warm, "") +
    t(52, 42, "期", 9, C.wh, 700, "middle") +
    t(72, 37, "留期 · 现在", 8, C.muted, 600) +
    t(72, 51, "2 件面包今晚 21:00 需要下架", 8.5, C.ink, 700) +
    t(72, 66, "轻点打开处理或稍后提醒", 7.5, C.muted, 500),
    "下拉通知栏或锁屏界面上弹出的系统通知卡片"
  );

  add("snackbar-undo",
    r(24, 28, 232, 36, 10, C.ink, "") +
    t(40, 49, "已归档 1 条记录", 9, C.wh, 600) +
    pill(194, 35, 48, 22, "撤销", "rgba(125,211,252,.2)", "#7DD3FC", "", 8.5) +
    t(140, 79, "先执行动作，再给 4 秒「撤销」机会", 8, C.muted, 500, "middle"),
    "比反复弹「确定删除吗」更顺手的容错反馈条"
  );

  add("callout-box",
    r(26, 18, 228, 58, 8, C.warmW, "") +
    r(26, 18, 5, 58, 2.5, C.warm, "") +
    t(42, 38, "今晚 21:00 提示", 9.5, C.warm, 700) +
    t(42, 56, "左侧彩色竖条 + 浅暖底，用于醒目提醒重点", 8.5, C.ink, 500),
    "AI 回答或文档中突出重点的左竖条提示块"
  );

  add("keyboard-shortcut-kbd",
    r(36, 22, 208, 44, 10, C.card, C.strong) +
    t(54, 48, "快速打开命令面板", 9, C.ink, 600) +
    r(166, 33, 24, 22, 5, C.elev, C.strong, 1.2) +
    t(178, 47, "⌘", 10, C.ink, 700, "middle") +
    r(196, 33, 24, 22, 5, C.elev, C.strong, 1.2) +
    t(208, 47, "K", 9.5, C.ink, 700, "middle") +
    t(140, 81, "微凸圆角小方框（<kbd> 样式）", 8, C.muted, 500, "middle"),
    "用来直观提示键盘快捷键的小按键徽标"
  );

  add("empty-prompt-card",
    r(28, 10, 224, 76, 12, C.card, C.strong) +
    t(140, 31, "你好，想了解哪方面？", 10, C.ink, 700, "middle") +
    pill(42, 42, 92, 18, "今天哪些要下架", C.elev, C.ink, C.line, 7.5) +
    pill(142, 42, 96, 18, "盘点各品类库存", C.elev, C.ink, C.line, 7.5) +
    pill(76, 64, 128, 16, "把临期面包置顶提醒", C.elev, C.ink, C.line, 7.5),
    "新对话或首次打开软件时引导用户的欢迎卡片"
  );

  add("progress-stepper-inline",
    r(32, 18, 216, 60, 12, C.card, C.strong) +
    pill(44, 27, 88, 19, "◌ 正在思考中…", C.elev, C.muted, "", 7.5) +
    t(144, 39, "→", 10, C.muted, 700, "middle") +
    pill(156, 27, 78, 19, "已思考 2 秒 ▸", C.accW, C.accI, "", 7.5) +
    t(44, 64, "AI 正文嵌在同一张气泡里，点胶囊展开过程", 8, C.muted, 500),
    "回答前立刻露出的等待/已思考折叠胶囊"
  );

  add("loading-overlay",
    r(28, 8, 224, 80, 10, "rgba(0,0,0,.42)", "") +
    r(64, 20, 152, 56, 12, C.card, C.strong) +
    c(140, 39, 9, "none", C.acc, 2.5) +
    t(140, 62, "正在恢复备份，请勿退出…", 8.5, C.ink, 700, "middle"),
    "备份恢复等高危操作期间锁住界面防误触的进度锁"
  );

  add("z-toast-stack",
    r(108, 12, 148, 20, 6, C.card, C.line, 1, 'opacity=".6"') +
    t(120, 25, "✓ 已复制第 1 条", 7.5, C.muted, 600) +
    r(100, 36, 156, 22, 6, C.card, C.strong, 1, 'opacity=".85"') +
    t(112, 50, "✓ 已复制第 2 条", 8, C.ink, 600) +
    r(92, 62, 164, 24, 7, C.ink, "") +
    t(104, 77, "✓ 最新：已保存全部修改", 8.5, C.wh, 700) +
    t(48, 52, "新消息从下\n往上堆叠", 8, C.muted, 500, "middle"),
    "Web / 桌面端右下角多条通知依次叠放的提示栈"
  );

  add("z-confirmation-copy",
    // 反例
    r(20, 20, 110, 56, 9, C.redW, C.red, 1) +
    t(75, 39, "✗ 含糊文案", 8, C.red, 700, "middle") +
    pill(42, 48, 66, 18, "确定 / 取消", C.card, C.red, C.red, 7.5) +
    // 正例
    r(150, 20, 110, 56, 9, C.grnW, C.grn, 1) +
    t(205, 39, "✓ 明确动词", 8, C.grn, 700, "middle") +
    pill(166, 48, 78, 18, "删除草稿 / 保留", C.grn, C.wh, "", 7.5),
    "确认按钮直接写清「动作+对象」，别偷懒写「确定」"
  );

  add("z-empty-filter-reset",
    r(28, 14, 224, 68, 10, C.card, C.strong) +
    t(42, 34, "选择分类", 9.5, C.ink, 700) +
    pill(194, 22, 44, 18, "重置", C.elev, C.accI, C.acc, 8) +
    pill(42, 48, 52, 20, "面包 ×", C.accW, C.accI, "", 8) +
    pill(100, 48, 52, 20, "临期 ×", C.accW, C.accI, "", 8) +
    t(238, 62, "一键清条件", 7.5, C.muted, 500, "end"),
    "多条件筛选后必须留一个显眼的「重置 / 清空」入口"
  );

  add("z-context-hint",
    r(32, 18, 216, 32, 8, C.card, C.strong) +
    t(44, 37, "2026-12-21", 9.5, C.ink, 600) +
    t(38, 66, "ⓘ 也可以写成 2026/12/21 或只填月日", 8, C.muted, 500) +
    t(38, 79, "紧贴输入框下方的灰色辅助说明", 7, C.soft, 500),
    "紧挨控件下方的短灰字说明，降低输入格式猜错率"
  );

  add("z-toast-dismiss",
    pill(24, 32, 92, 26, "已加到 2 个", C.ink, C.wh, "", 8.5) +
    t(140, 48, "→ 替换 →", 8.5, C.accI, 700, "middle") +
    pill(168, 32, 88, 26, "已加到 3 个", C.ink, C.wh, "", 8.5) +
    t(140, 77, "连点时不弹三条重叠，只刷新同一条并重置计时", 7.5, C.muted, 500, "middle"),
    "连续操作时替换旧 Toast 并重算 2 秒倒计时"
  );

  add("z-filter-count",
    r(28, 24, 102, 34, 9, C.card, C.strong) +
    pill(38, 31, 56, 20, "筛选 (3)", C.accW, C.accI, "", 8) +
    t(102, 44, "✓", 8.5, C.accI, 700) +
    r(150, 24, 102, 34, 9, C.card, C.strong) +
    pill(174, 31, 54, 20, "已下架", C.elev, C.ink, C.line, 8.5) +
    t(140, 76, "左：明确条件数；右：克制不堆杂乱数字", 8, C.muted, 500, "middle"),
    "只在帮助判断时展示数字，避免顶栏到哪里都挂角标"
  );

  add("z-nav-guard",
    r(28, 12, 224, 72, 10, C.card, C.strong) +
    r(36, 18, 96, 18, 5, C.elev, C.line) +
    t(46, 30, "draft.md", 8, C.ink, 600) +
    c(122, 27, 3.2, C.warm) +
    t(140, 56, "「有未保存更改，确定离开？」", 8.5, C.ink, 700, "middle") +
    pill(116, 63, 46, 16, "留下", C.acc, C.wh, "", 7.5) +
    pill(168, 63, 56, 16, "放弃更改", C.elev, C.red, C.red, 7.5),
    "圆点标记未保存 + 离开页面前拦截确认"
  );

  // ==================== 8. layout 空间质感 (25) ====================
  add("margin-padding-gap",
    r(20, 10, 240, 76, 8, C.warmW, C.warm, 1, 'stroke-dasharray="3 2"') +
    t(28, 22, "Margin 外边距", 7.5, C.warm, 700) +
    r(46, 26, 188, 50, 8, C.accW, C.acc, 1.2) +
    t(54, 38, "Padding 内边距", 7.5, C.accI, 700) +
    r(64, 43, 66, 24, 5, C.card, C.strong) + t(97, 58, "元素 A", 8, C.ink, 600, "middle") +
    ln(130, 55, 150, 55, C.red, 2) + t(140, 51, "Gap", 7, C.red, 700, "middle") +
    r(150, 43, 66, 24, 5, C.card, C.strong) + t(183, 58, "元素 B", 8, C.ink, 600, "middle"),
    "Margin 在框外、Padding 在框内、Gap 在相邻元素之间"
  );

  add("corner-radius",
    r(20, 22, 48, 38, 0, C.accW, C.acc, 1.3) + t(44, 44, "0", 10, C.accI, 700, "middle") + t(44, 76, "直角", 7.5, C.muted, 600, "middle") +
    r(84, 22, 48, 38, 8, C.accW, C.acc, 1.3) + t(108, 44, "8", 10, C.accI, 700, "middle") + t(108, 76, "控件 8dp", 7.5, C.muted, 600, "middle") +
    r(148, 22, 48, 38, 16, C.accW, C.acc, 1.3) + t(172, 44, "16", 10, C.accI, 700, "middle") + t(172, 76, "卡片 16dp", 7.5, C.muted, 600, "middle") +
    r(212, 22, 48, 38, 19, C.accW, C.acc, 1.3) + t(236, 44, "999", 9, C.accI, 700, "middle") + t(236, 76, "胶囊", 7.5, C.muted, 600, "middle"),
    "同一款产品统一 2–3 档圆角（如 8 / 16 / 胶囊）"
  );

  add("hairline-divider",
    r(32, 16, 216, 64, 10, C.card, C.strong) +
    t(46, 36, "第一行设置项", 9, C.ink, 600) +
    ln(46, 48, 234, 48, C.line, 1) +
    t(46, 66, "第二行设置项", 9, C.ink, 600) +
    t(234, 44, "0.5–1dp 极细线", 7, C.accI, 700, "end"),
    "分组行之间的极细浅灰线，别用粗黑线把画面切碎"
  );

  add("font-weight-cjk",
    r(24, 16, 108, 64, 8, C.card, C.strong) +
    t(78, 44, "常规体", 14, C.ink, 400, "middle") +
    t(78, 65, "Regular (400)", 8, C.muted, 500, "middle") +
    r(148, 16, 108, 64, 8, C.card, C.acc, 1.2) +
    t(202, 44, "真粗体", 14, C.ink, 700, "middle") +
    t(202, 65, "Bold (700) 清晰", 8, C.accI, 700, "middle"),
    "部分安卓 ROM 缺 500/600 中文字重，标题直接用 Bold 700"
  );

  add("tabular-numerals",
    r(26, 14, 108, 68, 8, C.card, C.strong) +
    t(118, 36, "111.11", 12, C.muted, 600, "end") +
    t(118, 54, "888.88", 12, C.muted, 600, "end") +
    t(80, 72, "比例数字（参差不齐）", 7, C.red, 600, "middle") +
    r(146, 14, 108, 68, 8, C.card, C.acc, 1.2) +
    t(238, 36, "111.11", 12, C.ink, 700, "end", 'font-family="ui-monospace,monospace"') +
    t(238, 54, "888.88", 12, C.ink, 700, "end", 'font-family="ui-monospace,monospace"') +
    t(200, 72, "等宽数字（竖向对齐）", 7, C.accI, 700, "middle"),
    "金额、库存、倒计时启用 tnum 等宽数字防止左右晃"
  );

  add("tinted-wash",
    r(22, 18, 72, 46, 10, C.redW, C.red, 1) + t(58, 44, "逾期", 10, C.red, 700, "middle") +
    r(104, 18, 72, 46, 10, C.ambW, C.amb, 1) + t(140, 44, "到期", 10, C.amb, 700, "middle") +
    r(186, 18, 72, 46, 10, C.bluW, C.blu, 1) + t(222, 44, "提醒", 10, C.blu, 700, "middle") +
    t(140, 81, "8–15% 透明度的同色系柔底（比大红实心更耐看）", 7.5, C.muted, 500, "middle"),
    "极浅同色系底配深色字，醒目但不刺眼"
  );

  add("ellipsis",
    r(36, 26, 208, 36, 9, C.card, C.strong) +
    t(50, 48, "桃李巧乐角面包（巧克力味…", 9.5, C.ink, 600) +
    pill(200, 35, 34, 18, "下架", C.elev, C.ink, C.strong, 7.5) +
    t(140, 79, "单行 maxLines=1 + TextOverflow.Ellipsis 不挤走右侧按钮", 7.5, C.muted, 500, "middle"),
    "标题超长时末尾截断成「…」，保住右侧按钮对齐"
  );

  add("elevation-shadow",
    r(26, 24, 68, 46, 9, C.card, C.line, 1) + t(60, 50, "0dp 平层", 8, C.muted, 600, "middle") +
    r(106, 20, 68, 46, 9, C.card, C.strong, 1, 'style="filter:drop-shadow(0 3px 4px rgba(0,0,0,.14))"') + t(140, 46, "2dp 浮起", 8, C.ink, 600, "middle") +
    r(186, 16, 68, 46, 9, C.card, C.strong, 1, 'style="filter:drop-shadow(0 8px 10px rgba(0,0,0,.22))"') + t(220, 42, "8dp 弹窗", 8, C.ink, 700, "middle"),
    "用柔和投影或浅色调差表达元素浮在纸面上多高"
  );

  add("acrylic-mica",
    r(24, 12, 232, 72, 12, C.accW, C.strong) +
    c(80, 36, 24, C.warm, "", 0) +
    c(184, 58, 28, C.blu, "", 0) +
    r(52, 22, 176, 52, 12, "rgba(255,255,255,.58)", C.wh, 1.2) +
    t(140, 46, "半透明毛玻璃透出底色", 9.5, C.ink, 700, "middle") +
    t(140, 61, "Mica / Acrylic / vibrancy", 7.5, C.muted, 600, "middle"),
    "半透明模糊材质让底色隐约透过来（克制使用）"
  );

  add("line-height",
    r(26, 14, 108, 68, 8, C.card, C.strong) +
    t(38, 32, "行距太挤很难读", 8.5, C.ink, 600) +
    t(38, 41, "两行字快要贴一起", 8.5, C.ink, 600) +
    t(80, 68, "1.0× 过紧", 7.5, C.red, 700, "middle") +
    r(146, 14, 108, 68, 8, C.card, C.acc, 1.2) +
    t(158, 32, "正文 1.5 倍行高", 8.5, C.ink, 600) +
    t(158, 47, "阅读舒服不累眼", 8.5, C.ink, 600) +
    t(200, 68, "1.45–1.6× 推荐", 7.5, C.accI, 700, "middle"),
    "中文正文建议 1.45–1.6 倍行高，序号与首行同一基线"
  );

  add("type-scale",
    t(28, 26, "标题 Headline", 14, C.ink, 700) +
    t(28, 44, "小节 Title", 11, C.ink, 700) +
    t(28, 61, "正文 Body（日常阅读主力字号）", 9.5, C.ink, 400) +
    t(28, 78, "辅助说明 Caption / Label", 8, C.muted, 500) +
    t(252, 26, "20–24sp", 7.5, C.accI, 600, "end") +
    t(252, 44, "16–18sp", 7.5, C.accI, 600, "end") +
    t(252, 61, "14–15sp", 7.5, C.accI, 600, "end") +
    t(252, 78, "11–12sp", 7.5, C.accI, 600, "end"),
    "全 App 固定 4–5 档字号阶梯，别到处写随意的 13.5 / 17.3"
  );

  add("dynamic-type",
    r(24, 22, 104, 52, 9, C.card, C.strong) +
    t(76, 46, "标准 100%", 9.5, C.ink, 600, "middle") +
    t(76, 62, "按钮单行正常", 7.5, C.muted, 500, "middle") +
    t(140, 50, "→", 12, C.muted, 700, "middle") +
    r(152, 14, 104, 68, 9, C.card, C.acc, 1.2) +
    t(204, 42, "放大 135%", 12.5, C.ink, 700, "middle") +
    t(204, 64, "容器自适应增高", 7.5, C.accI, 700, "middle"),
    "系统字体放大时别写死卡片固定高度，避免裁字"
  );

  add("visual-hierarchy",
    r(36, 12, 208, 72, 10, C.card, C.strong) +
    t(52, 34, "① 主角：桃李酵母面包", 12, C.ink, 700) +
    t(52, 52, "② 次级：明天到期 · 1 个", 9, C.warm, 600) +
    t(52, 69, "③ 辅助：2026-12-20 21:00 提醒", 7.5, C.soft, 400),
    "靠字号、字重、颜色深浅拉开「1 主角 · 2 次级 · 3 辅助」"
  );

  add("whitespace",
    r(26, 16, 104, 64, 8, C.redW, C.red, 1) +
    r(31, 21, 94, 14, 3, C.card, C.line) +
    r(31, 38, 94, 14, 3, C.card, C.line) +
    r(31, 55, 94, 14, 3, C.card, C.line) +
    t(78, 76, "太挤没呼吸感", 7, C.red, 700, "middle") +
    r(150, 16, 104, 64, 8, C.grnW, C.grn, 1) +
    r(160, 26, 84, 15, 4, C.card, C.line) +
    r(160, 51, 84, 15, 4, C.card, C.line) +
    t(202, 76, "留白更易扫读", 7, C.grn, 700, "middle"),
    "留白不是浪费，而是帮眼睛自动把信息分组"
  );

  add("semantic-color",
    c(48, 38, 14, C.acc) + t(48, 66, "primary", 7.5, C.ink, 600, "middle") +
    c(109, 38, 14, C.red) + t(109, 66, "error", 7.5, C.red, 600, "middle") +
    c(170, 38, 14, C.amb) + t(170, 66, "warning", 7.5, C.amb, 600, "middle") +
    c(231, 38, 14, C.grn) + t(231, 66, "success", 7.5, C.grn, 600, "middle") +
    t(140, 84, "按语义命名 Token，而不是写死 #E02D24", 7.5, C.muted, 500, "middle"),
    "用用途（主色/错误/提醒）命名颜色变量，方便换主题"
  );

  add("dark-mode",
    r(24, 16, 114, 64, 10, "#FAF8F4", C.strong) +
    t(81, 44, "浅色 Light", 10, "#1F1B16", 700, "middle") +
    t(81, 62, "暖白底 · 深墨字", 7.5, "#6E655A", 500, "middle") +
    r(142, 16, 114, 64, 10, "#171A1C", C.strong) +
    t(199, 44, "深色 Dark", 10, "#ECE8E1", 700, "middle") +
    t(199, 62, "深灰底 · 柔白字", 7.5, "#A59E94", 500, "middle"),
    "深色模式不是纯黑底死白字，而是用深灰层次与柔白"
  );

  add("css-grid-flex",
    // Flex
    r(20, 18, 110, 48, 7, C.bg, C.line) +
    r(26, 26, 28, 32, 4, C.accW, C.acc, 1) +
    r(59, 26, 28, 32, 4, C.accW, C.acc, 1) +
    r(92, 26, 32, 32, 4, C.accW, C.acc, 1) +
    t(75, 81, "Flex（单行/单列一维）", 7.5, C.muted, 600, "middle") +
    // Grid
    r(150, 18, 110, 48, 7, C.bg, C.line) +
    r(156, 24, 46, 16, 3, C.warmW, C.warm, 1) +
    r(208, 24, 46, 16, 3, C.warmW, C.warm, 1) +
    r(156, 45, 46, 16, 3, C.warmW, C.warm, 1) +
    r(208, 45, 46, 16, 3, C.warmW, C.warm, 1) +
    t(205, 81, "Grid（行+列二维）", 7.5, C.muted, 600, "middle"),
    "一维排一行用 Flex，二维卡片网格用 Grid"
  );

  add("z-clip-overflow",
    r(36, 20, 146, 52, 8, C.card, C.acc, 1.4) +
    t(48, 49, "超长内容被裁剪或滚动", 8.5, C.ink, 600) +
    r(182, 20, 62, 52, 4, C.redW, C.red, 1, 'stroke-dasharray="3 2"') +
    t(213, 49, "溢出区", 8, C.red, 700, "middle") +
    t(140, 84, "overflow: hidden（裁掉）或 auto（内部滚动）", 7.5, C.muted, 500, "middle"),
    "控制内容超出卡片边界时是裁掉、省略还是出滚动条"
  );

  add("z-icon-system",
    r(26, 16, 108, 64, 9, C.card, C.strong) +
    r(64, 26, 30, 26, 6, "none", C.muted, 1.8) +
    t(80, 67, "未选中：描边 Outlined", 7.5, C.muted, 600, "middle") +
    r(146, 16, 108, 64, 9, C.card, C.acc, 1.2) +
    r(184, 26, 30, 26, 6, C.acc, "") +
    t(200, 67, "选中：填充 Filled", 7.5, C.accI, 700, "middle"),
    "同源图标库保证尺寸一致：未选描边、选中填充"
  );

  add("selection-state",
    r(14, 28, 46, 30, 7, C.card, C.strong) + t(37, 46, "默认", 8, C.ink, 600, "middle") +
    r(66, 28, 46, 30, 7, C.elev, C.strong) + t(89, 46, "悬停", 8, C.ink, 600, "middle") +
    r(118, 28, 46, 30, 7, C.accW, C.strong) + t(141, 46, "按下", 8, C.accI, 700, "middle") +
    r(170, 28, 46, 30, 7, C.acc, "") + t(193, 46, "选中", 8, C.wh, 700, "middle") +
    r(222, 28, 46, 30, 7, C.elev, C.line, 1, 'opacity=".55"') + t(245, 46, "禁用", 8, C.soft, 500, "middle") +
    t(140, 77, "按钮/卡片完整的 5 种交互状态", 8, C.muted, 500, "middle"),
    "设计每个可点控件都要覆盖：默认、悬停、按下、选中、禁用"
  );

  add("divider-section-title",
    t(36, 26, "提醒与闹钟", 8, C.muted, 700) +
    r(32, 32, 216, 46, 10, C.card, C.strong) +
    t(46, 51, "默认新货提醒时间", 9, C.ink, 600) +
    ln(46, 59, 234, 59, C.line, 0.8) +
    t(46, 72, "测试闹钟（5 秒后响）", 9, C.ink, 600),
    "iOS 设置页常见：分组卡片正上方的小号灰色标题"
  );

  add("z-loading-skeleton-ratio",
    r(36, 16, 86, 52, 8, C.elev, C.acc, 1.1) +
    t(79, 45, "16:9 占位", 8.5, C.accI, 700, "middle") +
    t(140, 45, "→", 12, C.muted, 700, "middle") +
    r(158, 16, 86, 52, 8, C.accW, C.acc, 1.3) +
    t(201, 45, "图片加载后\n高度不跳动", 7.5, C.accI, 700, "middle") +
    t(140, 82, "aspectRatio 锁死宽高比，防止 CLS 画面抖动", 7.5, C.muted, 500, "middle"),
    "图片未加载时先按原比例占位，加载完下方文字不往下跳"
  );

  add("z-color-blind-safe",
    pill(28, 28, 104, 28, "⚠ 今天要下架", C.redW, C.red, C.red, 9) +
    pill(148, 28, 104, 28, "◷ 明天要注意", C.ambW, C.amb, C.amb, 9) +
    t(140, 76, "颜色 + 图标 + 文字三重冗余编码，色弱也能一眼分清", 7.5, C.muted, 500, "middle"),
    "别只靠红绿点区分状态，必须叠加图标或清晰文字"
  );

  add("z-content-padding",
    r(42, 8, 196, 80, 10, C.card, C.strong) +
    r(54, 16, 172, 20, 5, C.elev, "") +
    t(140, 29, "最后一条卡片", 8, C.ink, 600, "middle") +
    r(54, 42, 172, 38, 5, C.warmW, C.warm, 1, 'stroke-dasharray="3 2"') +
    t(110, 64, "底部留白 Padding", 7.5, C.warm, 700, "middle") +
    pill(156, 52, 62, 20, "+ 拍照", C.warm, C.wh, "", 7.5),
    "滚到最底时给悬浮按钮留出空白，别挡住最后一条内容"
  );

  add("z-divider-inset",
    r(32, 16, 216, 64, 10, C.card, C.strong) +
    c(52, 34, 9, C.accW) + t(70, 37, "第一行标题", 9, C.ink, 600) +
    ln(70, 48, 234, 48, C.acc, 1.3) +
    c(52, 62, 9, C.warmW) + t(70, 65, "第二行标题", 9, C.ink, 600) +
    t(234, 44, "← 从文字对齐处开始画", 7, C.accI, 700, "end"),
    "分割线从文字左侧起始，不穿透左侧头像/图标"
  );

  // ==================== 9. motion 手势无障碍 (18) ====================
  add("touch-target",
    r(108, 16, 64, 64, 12, C.accW, C.acc, 1.5, 'stroke-dasharray="4 3"') +
    r(124, 32, 32, 32, 7, C.card, C.strong, 1.2) +
    t(140, 52, "×", 14, C.ink, 700, "middle") +
    t(232, 42, "48×48dp", 8.5, C.accI, 700, "middle") +
    t(232, 54, "可点热区", 7.5, C.muted, 500, "middle") +
    t(48, 42, "24dp", 8.5, C.ink, 700, "middle") +
    t(48, 54, "可见图标", 7.5, C.muted, 500, "middle"),
    "小图标视觉可以小，但透明点击热区至少 48dp / 44pt"
  );

  add("programmatic-vs-drag",
    r(22, 16, 112, 64, 8, C.accW, C.acc, 1.1) +
    t(78, 38, "程序自动滚底", 8.5, C.accI, 700, "middle") +
    t(78, 54, "不收起键盘", 8, C.ink, 600, "middle") +
    r(146, 16, 112, 64, 8, C.warmW, C.warm, 1.1) +
    t(202, 38, "手指主动拖拽", 8.5, C.warm, 700, "middle") +
    t(202, 54, "才收起键盘", 8, C.ink, 600, "middle"),
    "必须区分「代码触发滚动」与「用户手指拖列表」"
  );

  add("pull-to-refresh",
    r(46, 8, 188, 80, 10, C.card, C.strong) +
    ln(140, 16, 140, 32, C.acc, 1.8) +
    c(140, 40, 9, C.card, C.acc, 2) +
    t(140, 44, "↻", 10, C.accI, 700, "middle") +
    t(140, 68, "↓ 下拉列表顶部触发刷新", 8.5, C.muted, 600, "middle"),
    "在列表最顶部继续往下拽时出现的旋转刷新圈"
  );

  add("swipe-action",
    r(24, 24, 232, 42, 10, C.card, C.strong) +
    r(184, 25, 71, 40, 8, C.red, "") +
    t(219, 49, "删除", 9.5, C.wh, 700, "middle") +
    r(25, 25, 160, 40, 8, C.card, C.strong) +
    t(38, 49, "← 左滑列表项露出操作", 8.5, C.ink, 600),
    "手指横滑一行露出隐藏的「标已读 / 删除」按钮"
  );

  add("focus-ring",
    r(76, 26, 128, 38, 10, C.card, C.strong) +
    r(71, 21, 138, 48, 14, "none", C.blu, 2.2) +
    t(140, 49, "提交表单", 10, C.ink, 700, "middle") +
    t(140, 84, "按 Tab 键切换焦点时可见的清晰高亮外圈", 7.5, C.muted, 500, "middle"),
    "键盘导航的蓝色焦点环（focus-visible），别粗暴去掉"
  );

  add("keyboard-shortcuts",
    r(26, 16, 228, 64, 10, C.card, C.strong) +
    t(42, 37, "搜索文件", 9, C.ink, 600) + pill(186, 26, 52, 18, "Ctrl + P", C.elev, C.ink, C.strong, 7.5) +
    ln(42, 48, 238, 48, C.line, 0.8) +
    t(42, 67, "全局命令", 9, C.ink, 600) + pill(186, 56, 52, 18, "⌘ + K", C.elev, C.ink, C.strong, 7.5),
    "高频桌面/Web 操作配快捷键并在菜单右侧标出"
  );

  add("haptics",
    r(108, 18, 64, 60, 12, C.card, C.strong, 1.4) +
    c(140, 48, 8, C.acc) +
    `<path d="M96 34 Q86 48 96 62" fill="none" stroke="${C.acc}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M88 26 Q72 48 88 70" fill="none" stroke="${C.acc}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>` +
    `<path d="M184 34 Q194 48 184 62" fill="none" stroke="${C.acc}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M192 26 Q208 48 192 70" fill="none" stroke="${C.acc}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`,
    "开关拨动或长按触发时配合马达的细微震动反馈"
  );

  add("a11y-label",
    r(30, 22, 54, 46, 10, C.card, C.strong) +
    t(57, 49, "⌕", 16, C.ink, 700, "middle") +
    t(102, 49, "→", 12, C.muted, 700, "middle") +
    r(120, 22, 134, 46, 10, C.accW, C.acc, 1.1) +
    t(132, 41, "🔊 读屏播报：", 7.5, C.accI, 700) +
    t(132, 56, "「搜索，按钮」", 9, C.ink, 700),
    "给纯图标按钮加 contentDescription / aria-label 方便读屏"
  );

  add("spring-motion",
    c(48, 52, 10, C.elev, C.strong) +
    `<path d="M58 52 C92 52 98 18 132 22 C160 26 168 44 196 38 C214 34 222 36 232 36" fill="none" stroke="${C.acc}" stroke-width="2.4" stroke-linecap="round"/>` +
    c(232, 36, 10, C.acc) +
    t(140, 80, "带自然缓冲阻尼的弹簧曲线（非生硬闪现）", 8, C.muted, 500, "middle"),
    "自然有物理惯性的弹簧过渡，比死板线性移动顺眼"
  );

  add("contrast-ratio",
    r(24, 16, 110, 64, 9, "#FFFFFF", C.strong) +
    t(79, 43, "浅灰字", 11, "#C4C4C4", 600, "middle") +
    t(79, 64, "1.7:1 ✗ 看不清", 7.5, C.red, 700, "middle") +
    r(146, 16, 110, 64, 9, "#FFFFFF", C.acc, 1.2) +
    t(201, 43, "深墨字", 11, "#1F1B16", 700, "middle") +
    t(201, 64, "16.2:1 ✓ 清晰", 7.5, C.grn, 700, "middle"),
    "正文与背景对比度至少达到 WCAG 4.5:1 才不费眼"
  );

  add("draft-persistence",
    r(28, 12, 224, 72, 10, C.card, C.strong) +
    r(42, 22, 196, 26, 8, C.elev, C.acc, 1.2) +
    t(52, 38, "未发送的文字：帮我查桃李…", 8.5, C.ink, 600) +
    pill(42, 55, 86, 18, "切去在架页", C.warmW, C.warm, "", 7.5) +
    t(140, 67, "→", 10, C.muted, 700, "middle") +
    pill(152, 55, 86, 18, "切回来字还在", C.grnW, C.grn, "", 7.5),
    "输入一半切去别的页面再回来，草稿文字不能丢"
  );

  add("optimistic-ui",
    c(48, 44, 14, C.redW, C.red) + t(48, 49, "♥", 12, C.red, 700, "middle") +
    t(82, 40, "① 点赞立刻变红", 8.5, C.ink, 700) +
    t(82, 54, "（不等网络回来）", 7.5, C.muted, 500) +
    t(174, 48, "→", 11, C.muted, 700, "middle") +
    t(224, 40, "② 后台请求", 8, C.accI, 700, "middle") +
    t(224, 54, "失败才回滚", 7.5, C.red, 600, "middle"),
    "先更新界面给即时反馈，接口真失败了再退回并提示"
  );

  add("context-menu-hover",
    r(28, 14, 224, 28, 7, C.card, C.line) +
    t(42, 31, "普通消息行（鼠标移开时很干净）", 8, C.muted, 500) +
    r(28, 48, 224, 34, 7, C.elev, C.acc, 1.1) +
    t(42, 68, "鼠标悬停时 →", 8, C.ink, 600) +
    pill(160, 56, 26, 18, "👍", C.card, C.ink, C.line, 8) +
    pill(190, 56, 26, 18, "↩", C.card, C.ink, C.line, 8) +
    pill(220, 56, 24, 18, "⋯", C.card, C.ink, C.line, 8),
    "桌面端鼠标移到某一行上才显示操作按钮，降低视觉噪音"
  );

  add("window-resize-sash",
    r(24, 14, 102, 68, 7, C.elev, C.strong) +
    t(75, 51, "侧栏", 8.5, C.muted, 600, "middle") +
    ln(140, 12, 140, 84, C.acc, 2.5) +
    t(140, 51, " ↔ ", 11, C.accI, 700, "middle") +
    r(154, 14, 102, 68, 7, C.card, C.strong) +
    t(205, 51, "主区", 8.5, C.ink, 600, "middle"),
    "鼠标移到面板分界线变成 ↔ 光标，拖住可调宽度"
  );

  add("drag-and-drop",
    r(26, 14, 92, 68, 8, C.bg, C.line) +
    r(34, 24, 76, 20, 5, C.elev, C.strong, 1, 'opacity=".5"') +
    t(72, 37, "原位置", 7.5, C.muted, 600, "middle") +
    r(110, 20, 96, 26, 7, C.card, C.acc, 1.5, 'style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.18))"') +
    t(158, 36, "⋮⋮ 拖动中的卡片", 8, C.accI, 700, "middle") +
    ln(160, 62, 248, 62, C.acc, 2.5) +
    t(204, 76, "蓝色投放指示线", 7.5, C.accI, 700, "middle"),
    "拖拽时卡片浮起带阴影，落点处亮出蓝色插入线"
  );

  add("z-swipe-back",
    r(36, 10, 208, 76, 12, C.card, C.strong) +
    r(36, 10, 28, 76, 10, C.elev, C.line) +
    `<path d="M44 48 L74 48" stroke="${C.acc}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M68 42 L76 48 L68 54" fill="none" stroke="${C.acc}" stroke-width="2.2" stroke-linecap="round"/>` +
    t(148, 46, "从左边缘向右滑", 9, C.ink, 700, "middle") +
    t(148, 60, "预览并回到上一页", 8, C.muted, 500, "middle"),
    "iOS 侧滑返回与 Android 14+ 预测性返回手势"
  );

  add("z-scroll-to-top",
    r(36, 10, 208, 76, 10, C.card, C.strong) +
    r(50, 20, 140, 12, 4, C.elev, "") +
    r(50, 38, 140, 12, 4, C.elev, "") +
    r(50, 56, 140, 12, 4, C.elev, "") +
    c(216, 62, 13, C.acc) +
    t(216, 66, "↑", 12, C.wh, 700, "middle") +
    t(120, 81, "长列表一键滚回顶部 / 回今天", 7.5, C.muted, 500, "middle"),
    "滚到很深的位置时出现的「↑ 回顶」或「回今天」按钮"
  );

  add("z-keyboard-dismiss",
    r(36, 8, 208, 80, 12, C.card, C.strong) +
    pill(50, 18, 92, 20, "发送消息 ↑", C.acc, C.wh, "", 8) +
    t(156, 31, "→", 11, C.muted, 700, "middle") +
    pill(168, 18, 62, 20, "隐藏键盘", C.grnW, C.grn, "", 8) +
    r(50, 48, 180, 28, 6, C.elev, C.strong, 1, 'stroke-dasharray="3 2"') +
    t(140, 65, "↓ 软键盘收起，完整露出 AI 回答", 8, C.ink, 600, "middle"),
    "明确定义什么时候收键盘（点发送 / 拖列表 / 点空白）"
  );

  // ==================== 全屏定位升级（scope: "full"） ====================
  // 手机端整机定位（26 词）
  addFull("status-bar", phoneCtx(
    r(18, 9, 50, 10, 4, C.acc, C.acc, 0.6),
    pill(104, 20, 74, 16, "全屏位置：最顶部", C.accW, C.accI, "", 7.5) +
    r(104, 44, 152, 22, 6, C.elev, C.line) + t(114, 58, "20:00", 9, C.ink, 700) + t(246, 58, "5G · 92%", 8, C.muted, 600, "end") +
    t(104, 82, "系统栏：时间 / 信号 / 电量（浅底配深标）", 7.5, C.muted, 500), 14
  ), "整机位置：屏幕最顶端系统栏，App 可控制背景透明与图标深浅");

  addFull("edge-to-edge", phoneCtx(
    r(18, 9, 50, 86, 8, C.accW, C.acc, 1.5),
    pill(104, 18, 86, 16, "全屏：底色铺满整屏", C.accW, C.accI, "", 7.5) +
    r(104, 42, 70, 38, 6, C.redW, C.red, 0.9) + t(139, 60, "死白断层", 8, C.red, 700, "middle") + t(139, 72, "✗ 反例", 7, C.red, 600, "middle") +
    r(186, 42, 70, 38, 6, C.grnW, C.grn, 1) + t(221, 60, "贯穿上下", 8, C.grn, 700, "middle") + t(221, 72, "✓ 沉浸", 7, C.grn, 600, "middle"), 46
  ), "整机位置：画面穿透状态栏与手势条，彻底消除上下色带断层");

  addFull("window-insets", phoneCtx(
    r(18, 9, 50, 11, 3, C.warmW, C.warm, 1, 'stroke-dasharray="2 1"') +
    r(18, 83, 50, 12, 3, C.warmW, C.warm, 1, 'stroke-dasharray="2 1"'),
    pill(104, 18, 86, 16, "全屏：上下避让边界", C.warmW, C.warm, "", 7.5) +
    r(104, 41, 152, 16, 4, C.warmW, C.warm, 0.8, 'stroke-dasharray="2 1"') + t(180, 52, "statusBarsPadding 避让顶部", 7.5, C.warm, 700, "middle") +
    r(104, 63, 152, 16, 4, C.warmW, C.warm, 0.8, 'stroke-dasharray="2 1"') + t(180, 74, "navigationBarsPadding 避让底部", 7.5, C.warm, 700, "middle"), 14
  ), "整机位置：虚线标记的安全区，内容需要退让避免被系统元素挡住");

  addFull("ime-inset", phoneCtx(
    r(19, 60, 48, 34, 4, C.elev, C.strong, 1) + t(43, 80, "键盘", 7, C.muted, 700, "middle") +
    r(20, 49, 46, 9, 4, C.acc, C.acc, 0.6),
    pill(104, 18, 86, 16, "全屏：贴合键盘上沿", C.accW, C.accI, "", 7.5) +
    r(104, 41, 152, 18, 9, C.card, C.acc, 1.3) + t(114, 53, "输入框随 imePadding 上推", 7.5, C.accI, 700) +
    r(104, 64, 152, 18, 5, C.elev, C.line) + t(180, 76, "软键盘 IME 区域", 7.5, C.muted, 600, "middle"), 54
  ), "整机位置：键盘弹起时输入区紧贴键盘顶边，不遮挡消息与按钮");

  addFull("gesture-bar", phoneCtx(
    r(26, 87, 34, 5, 2.5, C.acc, ""),
    pill(104, 18, 82, 16, "全屏位置：最底部", C.accW, C.accI, "", 7.5) +
    r(104, 43, 152, 24, 6, C.elev, C.line) + r(148, 53, 64, 4, 2, C.ink, "", 0, 'opacity=".75"') +
    t(104, 82, "底部横条：上滑回桌面，按钮别压在它上面", 7.2, C.muted, 500), 90
  ), "整机位置：屏幕底端系统手势横条，底部元素需留出安全缓冲");

  addFull("safe-area-cutout", phoneCtx(
    r(31, 10, 24, 7, 3.5, C.ink, "") + r(20, 18, 46, 10, 3, C.warmW, C.warm, 0.9, 'stroke-dasharray="2 1"'),
    pill(104, 18, 84, 16, "全屏：刘海 / 灵动岛", C.warmW, C.warm, "", 7.5) +
    r(136, 40, 88, 16, 8, C.ink, "") + c(210, 48, 3, C.muted) +
    t(180, 73, "重要文字与按钮必须避开顶部黑槽", 7.5, C.muted, 500, "middle"), 14
  ), "整机位置：顶部挖孔、刘海或灵动岛区域，禁止压住关键文字");

  addFull("sticky-header", phoneCtx(
    r(19, 19, 48, 9, 2, C.acc, ""),
    pill(104, 18, 86, 16, "全屏：滚动钉在顶边", C.accW, C.accI, "", 7.5) +
    r(104, 40, 152, 16, 4, C.accW, C.acc, 0.9) + t(112, 51, "今天要下架（吸顶分组标题）", 7.5, C.accI, 700) +
    t(112, 69, "桃李酵母面包 · 明天到期", 7.5, C.ink, 500) +
    t(112, 82, "列表上滑时标题不滚出视野", 7, C.muted, 500), 23
  ), "整机位置：内容向上滚动时吸在顶部不消失的分组标题");

  addFull("top-app-bar", phoneCtx(
    r(19, 19, 48, 11, 2, C.acc, ""),
    pill(104, 18, 82, 16, "全屏位置：顶部栏", C.accW, C.accI, "", 7.5) +
    r(104, 41, 152, 24, 7, C.bg, C.line) + t(114, 56, "‹ 返回", 8, C.accI, 700) + t(180, 56, "留期", 9, C.ink, 700, "middle") + pill(218, 46, 32, 14, "已下架", C.elev, C.ink, C.strong, 6.5) +
    t(104, 81, "左返回 · 中标题 · 右最多 1–2 个操作", 7.3, C.muted, 500), 24
  ), "整机位置：状态栏正下方的页面标题与主操作栏");

  addFull("large-top-app-bar", phoneCtx(
    r(19, 19, 48, 22, 3, C.accW, C.acc, 1.1) + r(22, 25, 22, 5, 2, C.acc, ""),
    pill(104, 18, 86, 16, "全屏：可折叠大标题", C.accW, C.accI, "", 7.5) +
    t(106, 54, "设置", 14, C.ink, 700) + t(148, 52, "→ 上滑折叠为 →", 7.5, C.muted, 600) + t(228, 52, "设置", 9, C.accI, 700) +
    t(106, 78, "iOS 设置 / 备忘录首页常见顶部大标题", 7.5, C.muted, 500), 30
  ), "整机位置：页面顶部的大号标题区，滚动时平滑收成小标题");

  addFull("bottom-nav-bar", phoneCtx(
    r(19, 77, 48, 12, 2, C.acc, ""),
    pill(104, 18, 82, 16, "全屏位置：最底栏", C.accW, C.accI, "", 7.5) +
    r(104, 41, 152, 26, 7, C.elev, C.line) +
    pill(110, 46, 40, 16, "在架", C.accW, C.accI, "", 7.5) + t(180, 57, "日历", 8, C.muted, 600, "middle") + t(230, 57, "小期", 8, C.muted, 600, "middle") +
    t(104, 82, "3–5 个顶级频道（高 56–64dp + 安全区）", 7.2, C.muted, 500), 83
  ), "整机位置：贴近底部的顶级频道切换栏，不放一次性按钮");

  addFull("app-bar-bottom", phoneCtx(
    r(19, 76, 48, 12, 2, C.warm, ""),
    pill(104, 18, 88, 16, "全屏：底部动作操作栏", C.warmW, C.warm, "", 7.5) +
    r(104, 41, 152, 24, 7, C.elev, C.line) +
    t(124, 56, "分享", 8, C.ink, 600, "middle") + t(162, 56, "编辑", 8, C.ink, 600, "middle") + t(200, 56, "收藏", 8, C.ink, 600, "middle") + t(238, 56, "删除", 8, C.red, 700, "middle") +
    t(104, 81, "看图/多选时对当前内容执行操作", 7.5, C.muted, 500), 82
  ), "整机位置：页面底部承载分享/编辑/删除的操作栏");

  addFull("z-floating-nav-pill", phoneCtx(
    r(23, 76, 40, 10, 5, C.acc, C.card, 0.8),
    pill(104, 18, 84, 16, "全屏：底部悬浮胶囊", C.accW, C.accI, "", 7.5) +
    r(114, 43, 132, 24, 12, C.card, C.strong, 1.2) + pill(119, 47, 38, 16, "首页", C.accW, C.accI, "", 7.5) + t(180, 58, "日历", 8, C.muted, 600, "middle") + t(222, 58, "助手", 8, C.muted, 600, "middle") +
    t(104, 82, "不贴满底边，内容从背后滚过", 7.5, C.muted, 500), 81
  ), "整机位置：悬浮在页面底部上方的胶囊式导航条");

  addFull("bottom-sheet", phoneCtx(
    r(18, 9, 50, 86, 8, "rgba(0,0,0,.22)", "") +
    r(18, 52, 50, 43, 8, C.card, C.acc, 1.3) + r(36, 55, 14, 2, 1, C.strong, ""),
    pill(104, 18, 84, 16, "全屏：底部升起半屏", C.accW, C.accI, "", 7.5) +
    r(104, 40, 152, 34, 9, C.card, C.acc, 1.1) + r(168, 44, 24, 2.5, 1.2, C.strong, "") +
    t(180, 62, "背压遮罩 · 顶带手柄 · 可下拉关", 7.5, C.ink, 600, "middle") +
    t(104, 85, "常用作分类、筛选、下架原因抽屉", 7.3, C.muted, 500), 70
  ), "整机位置：从屏幕底边滑出的模态半屏抽屉，背景暗幕压暗");

  addFull("standard-bottom-sheet", phoneCtx(
    r(18, 60, 50, 35, 8, C.card, C.acc, 1.2) + r(36, 63, 14, 2, 1, C.strong, ""),
    pill(104, 18, 86, 16, "全屏：常驻底部面板", C.accW, C.accI, "", 7.5) +
    t(104, 52, "无暗幕 Scrim，底层地图仍可自由拖动", 7.8, C.ink, 600) +
    t(104, 70, "代表：高德 / Google / Apple 地图地点卡", 7.5, C.muted, 500), 72
  ), "整机位置：常驻停靠在底部的非模态面板，不挡住背景操作");

  addFull("mini-player", phoneCtx(
    r(20, 67, 46, 9, 3, C.acc, "") + r(19, 78, 48, 10, 2, C.elev, C.line),
    pill(104, 18, 88, 16, "全屏：底栏正上方常驻", C.accW, C.accI, "", 7.5) +
    r(104, 42, 152, 22, 6, C.elev, C.acc, 1) + r(109, 46, 14, 14, 3, C.acc, "") + t(128, 56, "正在播放 · 歌名", 8, C.ink, 700) + t(246, 56, "▶", 8.5, C.accI, 700, "end") +
    t(104, 80, "跨页保持可见（如 Spotify / Apple 音乐）", 7.3, C.muted, 500), 71
  ), "整机位置：紧贴在底部导航栏上方的常驻迷你播控条");

  addFull("z-modal-sheet-detent", phoneCtx(
    r(18, 36, 50, 59, 6, C.accW, C.acc, 1, 'stroke-dasharray="2 1"') +
    ln(20, 74, 66, 74, C.acc, 1) + ln(20, 54, 66, 54, C.acc, 1),
    pill(104, 18, 86, 16, "全屏：三档停靠高度", C.accW, C.accI, "", 7.5) +
    r(104, 42, 46, 36, 6, C.elev, C.line) + r(104, 64, 46, 14, 4, C.acc, "") + t(127, 74, "25%", 7, C.wh, 700, "middle") +
    r(157, 42, 46, 36, 6, C.elev, C.line) + r(157, 54, 46, 24, 4, C.acc, "") + t(180, 69, "50%", 7, C.wh, 700, "middle") +
    r(210, 42, 46, 36, 6, C.elev, C.line) + r(210, 46, 46, 32, 4, C.acc, "") + t(233, 65, "90%", 7, C.wh, 700, "middle"), 58
  ), "整机位置：底部抽屉支持停靠的小 / 半屏 / 全屏高度档位");

  addFull("z-action-sheet-dest", phoneCtx(
    r(18, 9, 50, 86, 8, "rgba(0,0,0,.22)", "") +
    r(21, 64, 44, 18, 5, C.redW, C.red, 1) + r(21, 84, 44, 8, 4, C.card, C.strong, 0.7),
    pill(104, 18, 86, 16, "全屏：底部操作选择表", C.redW, C.red, "", 7.5) +
    r(104, 40, 152, 22, 6, C.card, C.strong) + t(180, 54, "删除照片（危险操作标红）", 8, C.red, 700, "middle") +
    r(104, 66, 152, 16, 6, C.elev, C.strong) + t(180, 77, "取消（单独隔开防误触）", 7.5, C.ink, 600, "middle"), 73
  ), "整机位置：从底部弹出的危险操作确认表与独立取消按钮");

  addFull("fab", phoneCtx(
    r(45, 67, 20, 9, 4.5, C.warm, ""),
    pill(104, 18, 82, 16, "全屏位置：右下角", C.warmW, C.warm, "", 7.5) +
    r(152, 43, 86, 24, 12, C.warm, "") + t(195, 58, "+ 拍照入库", 8.5, C.wh, 700, "middle") +
    t(104, 82, "全屏唯一主新建入口，列表底须留白防遮挡", 7.2, C.muted, 500), 71
  ), "整机位置：悬浮在屏幕右下角、底栏上方的核心新建按钮");

  addFull("snackbar-toast", phoneCtx(
    r(21, 70, 44, 9, 4.5, C.ink, ""),
    pill(104, 18, 86, 16, "全屏：底部短暂浮条", C.accW, C.accI, "", 7.5) +
    r(104, 42, 152, 22, 11, C.ink, "") + t(114, 56, "✓ 已下架 · 2 秒消失", 7.8, C.wh, 600) + t(246, 56, "撤销", 7.8, "#7DD3FC", 700, "end") +
    t(104, 81, "不占列表空间，连点时替换旧提示", 7.5, C.muted, 500), 74
  ), "整机位置：底部短暂浮出并自动消失的轻提示胶囊");

  addFull("banner-infobar", phoneCtx(
    r(19, 21, 48, 12, 2, C.ambW, C.amb, 1.1),
    pill(104, 18, 82, 16, "全屏：页顶持久横幅", C.ambW, C.amb, "", 7.5) +
    r(104, 41, 152, 24, 6, C.ambW, C.amb, 1) + t(112, 56, "⚠ 当前离线，联网后同步", 7.8, C.amb, 700) +
    t(104, 81, "比 Toast 持久，条件解除后才消失", 7.5, C.muted, 500), 27
  ), "整机位置：常驻在顶栏下方的系统级信息或警告横幅");

  addFull("notification-shade-card", phoneCtx(
    r(18, 9, 50, 86, 8, "rgba(0,0,0,.22)", "") + r(21, 16, 44, 22, 5, C.card, C.acc, 1.1),
    pill(104, 18, 86, 16, "全屏：锁屏 / 通知栏", C.accW, C.accI, "", 7.5) +
    r(104, 41, 152, 34, 9, C.card, C.strong) + r(112, 48, 18, 18, 4, C.warm, "") + t(121, 60, "期", 7.5, C.wh, 700, "middle") +
    t(136, 55, "留期 · 现在", 7.5, C.muted, 600) + t(136, 68, "2 件面包今晚 21:00 下架", 7.8, C.ink, 700), 27
  ), "整机位置：App 外锁屏界面或下拉通知栏中的提醒卡片");

  addFull("z-content-padding", phoneCtx(
    r(19, 73, 48, 14, 3, C.warmW, C.warm, 1, 'stroke-dasharray="2 1"') + r(46, 75, 18, 8, 4, C.warm, ""),
    pill(104, 18, 86, 16, "全屏：滚动末尾留白", C.warmW, C.warm, "", 7.5) +
    t(104, 52, "列表底部加 contentPadding（约 88dp）", 8, C.ink, 700) +
    t(104, 70, "防止最后一张卡片被右下悬浮按钮挡住", 7.5, C.muted, 500), 80
  ), "整机位置：滚动列表最末尾专门给悬浮按钮/底栏留出的空白");

  addFull("pull-to-refresh", phoneCtx(
    r(19, 20, 48, 16, 4, C.accW, C.acc, 0.9) + c(43, 28, 4, C.card, C.acc, 1.4),
    pill(104, 18, 86, 16, "全屏：列表顶部下拉区", C.accW, C.accI, "", 7.5) +
    c(180, 50, 10, C.card, C.acc, 2) + t(180, 54, "↻", 10, C.accI, 700, "middle") +
    t(180, 77, "滚到最顶继续下拉触发手动刷新", 7.5, C.muted, 500, "middle"), 28
  ), "整机位置：列表顶部下拉时露出的旋转刷新指示区");

  addFull("z-swipe-back", phoneCtx(
    r(18, 18, 10, 68, 3, C.accW, C.acc, 1) + ln(22, 52, 42, 52, C.acc, 2),
    pill(104, 18, 88, 16, "全屏：左边缘侧滑返回", C.accW, C.accI, "", 7.5) +
    t(104, 52, "从左边缘右滑 → 预览上一页并返回", 8, C.ink, 700) +
    t(104, 70, "iOS 全屏侧滑 / Android 14+ 预测性返回", 7.5, C.muted, 500), 52
  ), "整机位置：屏幕左边缘热区发起的返回上一级手势");

  addFull("z-scroll-to-top", phoneCtx(
    c(57, 74, 5.5, C.acc) + t(57, 77, "↑", 7, C.wh, 700, "middle"),
    pill(104, 18, 82, 16, "全屏：一键回顶入口", C.accW, C.accI, "", 7.5) +
    c(132, 54, 12, C.acc) + t(132, 58, "↑", 11, C.wh, 700, "middle") +
    t(154, 51, "滚深后浮现「↑ 回顶部」", 8, C.ink, 700) + t(154, 65, "日历页对应「回今天」胶囊", 7.5, C.muted, 500), 74
  ), "整机位置：长列表滚动到底部时出现的一键回顶/回今天按钮");

  addFull("z-keyboard-dismiss", phoneCtx(
    r(19, 60, 48, 34, 4, C.grnW, C.grn, 1, 'stroke-dasharray="2 1"') + t(43, 80, "↓ 收起", 7, C.grn, 700, "middle"),
    pill(104, 18, 88, 16, "全屏：软键盘收起时机", C.grnW, C.grn, "", 7.5) +
    t(104, 51, "发送 / 拖列表 / 点空白 → 立刻收键盘", 7.8, C.ink, 700) +
    t(104, 69, "自动滚底不收键盘，避免打断输入", 7.5, C.muted, 500), 77
  ), "整机位置：下半屏软键盘区域，发完消息主动收起以露出回答");

  // Web / 桌面端整窗定位（20 词）
  addFull("main-content", winCtx(
    r(44, 30, 67, 56, 4, C.accW, C.acc, 1.4),
    pill(138, 22, 82, 15, "整窗：主内容舞台", C.accW, C.accI, "", 7.5) +
    t(138, 52, "扣掉顶栏/侧栏后最大面积区域", 7.6, C.ink, 600) +
    t(138, 70, "如编辑器、日历主体、商品瀑布流", 7.3, C.muted, 500), 111, 56
  ), "整窗位置：占据最大视觉面积的核心主内容区域");

  addFull("title-bar", winCtx(
    r(11, 13, 104, 13, 6, C.acc, ""),
    pill(138, 22, 82, 15, "整窗位置：最顶条", C.accW, C.accI, "", 7.5) +
    t(138, 52, "macOS 红绿灯 / Win 最小化关闭", 7.6, C.ink, 600) +
    t(138, 70, "显示文档名，空白处可拖动窗口", 7.3, C.muted, 500), 114, 20
  ), "整窗位置：桌面窗口最顶端的标题与控制按钮栏");

  addFull("menu-bar", winCtx(
    r(11, 25, 104, 9, 2, C.acc, ""),
    pill(138, 22, 84, 15, "整窗：顶部菜单条", C.accW, C.accI, "", 7.5) +
    t(138, 52, "文件 · 编辑 · 视图 · 窗口 · 帮助", 7.8, C.ink, 700) +
    t(138, 70, "macOS 固定在屏幕最顶端全局栏", 7.3, C.muted, 500), 114, 30
  ), "整窗位置：窗口标题下方（或 macOS 屏幕顶）的层级菜单条");

  addFull("desktop-status-bar", winCtx(
    r(11, 80, 104, 11, 4, C.acc, ""),
    pill(138, 22, 84, 15, "整窗位置：最底条", C.accW, C.accI, "", 7.5) +
    t(138, 52, "分支 / 行列号 / 字数 / 错误数", 7.8, C.ink, 700) +
    t(138, 70, "只读信息条，不抢主舞台注意力", 7.3, C.muted, 500), 114, 86
  ), "整窗位置：桌面软件最底部的窄状态栏（如 VS Code 蓝条）");

  addFull("split-pane", winCtx(
    r(43, 29, 32, 57, 3, C.elev, C.strong) + ln(77, 29, 77, 86, C.acc, 2.2) + r(79, 29, 32, 57, 3, C.accW, C.acc, 0.9),
    pill(138, 22, 86, 15, "整窗：双栏可拖分割", C.accW, C.accI, "", 7.5) +
    t(138, 52, "拖住中间分割线 ↔ 调节栏宽", 7.8, C.ink, 700) +
    t(138, 70, "如 Apple 邮件、VS Code 分屏", 7.3, C.muted, 500), 78, 56
  ), "整窗位置：主舞台内被可拖动分割线拆开的多栏视图");

  addFull("master-detail", winCtx(
    r(15, 30, 32, 56, 3, C.elev, C.strong) + r(18, 43, 26, 9, 2, C.acc, "") + r(50, 30, 61, 56, 3, C.accW, C.acc, 1.1),
    pill(138, 22, 84, 15, "整窗：左列表右详情", C.accW, C.accI, "", 7.5) +
    t(138, 52, "左选一条 → 右侧同步切详情", 7.8, C.ink, 700) +
    t(138, 70, "不丢滚动位置与筛选条件", 7.3, C.muted, 500), 80, 56
  ), "整窗位置：左侧列表与右侧详情并排联动的经典布局");

  addFull("app-shell", winCtx(
    r(11, 13, 104, 13, 4, C.warmW, C.warm, 0.9) + r(14, 29, 26, 56, 3, C.warmW, C.warm, 0.9),
    pill(138, 22, 82, 15, "整窗：固定外框架", C.warmW, C.warm, "", 7.5) +
    t(138, 52, "顶栏 + 侧栏构成不变外壳", 7.8, C.ink, 700) +
    t(138, 70, "切页只换中间主内容区", 7.3, C.muted, 500), 40, 56
  ), "整窗位置：跨页面固定不动的顶栏 / 侧栏 / 底栏外壳");

  addFull("global-header-actions", winCtx(
    r(76, 15, 35, 9, 4, C.acc, ""),
    pill(138, 22, 88, 15, "整窗：顶栏最右上角", C.accW, C.accI, "", 7.5) +
    t(138, 52, "新建 + · 通知 · 帮助 · 头像", 7.8, C.ink, 700) +
    t(138, 70, "全站各页面位置保持固定", 7.3, C.muted, 500), 111, 20
  ), "整窗位置：全局顶栏右上角的常驻账号与快捷工具组");

  addFull("window-controls-spacer", winCtx(
    r(36, 15, 58, 9, 3, C.accW, C.acc, 1, 'stroke-dasharray="2 1"'),
    pill(138, 22, 88, 15, "整窗：标题栏拖动区", C.accW, C.accI, "", 7.5) +
    t(138, 52, "空白不放按钮，专供拖动窗口", 7.8, C.ink, 700) +
    t(138, 70, "Electron / 无边框桌面必备", 7.3, C.muted, 500), 94, 20
  ), "整窗位置：标题栏中间留出可按住拖动整个窗口的空白区");

  addFull("navigation-rail", winCtx(
    r(13, 28, 11, 58, 3, C.acc, ""),
    pill(138, 22, 86, 15, "整窗：最左侧窄图标轨", C.accW, C.accI, "", 7.5) +
    t(138, 52, "宽 56–80px，放顶级图标入口", 7.8, C.ink, 700) +
    t(138, 70, "代表：Slack / Teams / 平板 Gmail", 7.3, C.muted, 500), 24, 56
  ), "整窗位置：贴在窗口最左侧的竖排紧凑图标导航轨");

  addFull("navigation-drawer", winCtx(
    r(11, 26, 104, 65, 4, "rgba(0,0,0,.22)", "") + r(11, 26, 40, 65, 3, C.card, C.acc, 1.3),
    pill(138, 22, 84, 15, "整窗：左侧滑出抽屉", C.accW, C.accI, "", 7.5) +
    t(138, 52, "覆盖在页面上，右侧暗幕遮罩", 7.8, C.ink, 700) +
    t(138, 70, "适合低频菜单或窄屏折叠导航", 7.3, C.muted, 500), 51, 56
  ), "整窗位置：从左侧拉出、带蒙层的完整导航抽屉菜单");

  addFull("sidebar", winCtx(
    r(13, 28, 28, 58, 3, C.accW, C.acc, 1.3),
    pill(138, 22, 86, 15, "整窗：左侧常驻目录栏", C.accW, C.accI, "", 7.5) +
    t(138, 52, "页面树 / 会话列表 / 个人收藏", 7.8, C.ink, 700) +
    t(138, 70, "宽屏常驻可折叠，窄屏收成抽屉", 7.3, C.muted, 500), 41, 56
  ), "整窗位置：Web / 桌面左侧常驻且可折叠的目录侧栏");

  addFull("sticky-navbar", winCtx(
    r(11, 13, 104, 14, 4, C.acc, ""),
    pill(138, 22, 86, 15, "整窗：吸顶全局导航条", C.accW, C.accI, "", 7.5) +
    t(138, 52, "页面往下滚，顶部始终贴边可见", 7.6, C.ink, 700) +
    t(138, 70, "加半透明毛玻璃与底细线隔离正文", 7.2, C.muted, 500), 115, 20
  ), "整窗位置：网页滚动时始终固定在浏览器顶部的导航栏");

  addFull("activity-bar", winCtx(
    r(11, 26, 11, 64, 3, C.ink, "") + r(11, 32, 2.5, 11, 1, C.acc, ""),
    pill(138, 22, 84, 15, "整窗：最左深色活动栏", C.accW, C.accI, "", 7.5) +
    t(138, 52, "切换资源管理器 / 搜索 / Git / 扩展", 7.4, C.ink, 700) +
    t(138, 70, "VS Code / Cursor 标志性最左条", 7.3, C.muted, 500), 22, 56
  ), "整窗位置：IDE 最左侧极窄的深色工具模式切换条");

  addFull("anchor-toc", winCtx(
    r(88, 30, 23, 56, 3, C.accW, C.acc, 1.2) + ln(88, 42, 88, 54, C.acc, 2.2),
    pill(138, 22, 86, 15, "整窗：右侧本页目录", C.accW, C.accI, "", 7.5) +
    t(138, 52, "On this page · 随滚动高亮小节", 7.6, C.ink, 700) +
    t(138, 70, "MDN / OpenAI / Stripe 文档标配", 7.3, C.muted, 500), 111, 52
  ), "整窗位置：文档页正文右侧吸顶的当前页面章节目录");

  addFull("z-responsive-drawer", winCtx(
    r(11, 13, 104, 13, 4, C.elev, C.line) + ln(18, 17, 25, 17, C.acc, 1.4) + ln(18, 20, 25, 20, C.acc, 1.4) + ln(18, 23, 25, 23, C.acc, 1.4) +
    r(11, 26, 44, 65, 3, C.accW, C.acc, 1.2),
    pill(138, 22, 86, 15, "整窗：窄屏汉堡抽屉", C.accW, C.accI, "", 7.5) +
    t(138, 52, "小屏把侧栏收进左上角「≡」", 7.8, C.ink, 700) +
    t(138, 70, "点击后从左侧临时展开菜单", 7.3, C.muted, 500), 55, 56
  ), "整窗位置：移动端窄屏网页把左侧导航收进顶部汉堡菜单");

  addFull("side-drawer", winCtx(
    r(72, 26, 43, 65, 4, C.card, C.acc, 1.4) + r(72, 26, 43, 10, 3, C.accW, ""),
    pill(138, 22, 86, 15, "整窗：右侧滑出详情", C.accW, C.accI, "", 7.5) +
    t(138, 52, "点表格一行 → 右侧抽屉看/改详情", 7.4, C.ink, 700) +
    t(138, 70, "不离开当前列表，关掉继续浏览", 7.3, C.muted, 500), 115, 56
  ), "整窗位置：从窗口右侧边缘滑出的详情编辑抽屉");

  addFull("inspector-panel", winCtx(
    r(84, 28, 30, 61, 3, C.accW, C.acc, 1.3),
    pill(138, 22, 84, 15, "整窗：右侧检查器栏", C.accW, C.accI, "", 7.5) +
    t(138, 52, "显示当前选中元素的属性参数", 7.6, C.ink, 700) +
    t(138, 70, "Figma / Xcode / Keynote 右栏", 7.3, C.muted, 500), 114, 56
  ), "整窗位置：工作台最右侧用于精调选中对象属性的检查器");

  addFull("bottom-panel-dock", winCtx(
    r(43, 62, 70, 27, 3, C.accW, C.acc, 1.3),
    pill(138, 22, 86, 15, "整窗：底部停靠面板", C.accW, C.accI, "", 7.5) +
    t(138, 52, "终端 · 输出 · 问题 · 开发者工具", 7.6, C.ink, 700) +
    t(138, 70, "支持拖高或折叠，不干扰编辑区", 7.3, C.muted, 500), 113, 74
  ), "整窗位置：停靠在编辑器主舞台正下方的终端与诊断区");

  addFull("window-sheet-macos", winCtx(
    r(11, 26, 104, 65, 4, "rgba(0,0,0,.18)", "") + r(30, 26, 66, 44, 6, C.card, C.acc, 1.4),
    pill(138, 22, 88, 15, "整窗：标题栏下附着表", C.accW, C.accI, "", 7.5) +
    t(138, 52, "macOS 保存/打印表单滑出位置", 7.6, C.ink, 700) +
    t(138, 70, "绑定当前窗口，不挡住其他软件", 7.3, C.muted, 500), 96, 48
  ), "整窗位置：macOS 专属，从当前窗口标题栏下方滑出的表单");

  window.UI_GLOSSARY_PREVIEWS = P;
})();
