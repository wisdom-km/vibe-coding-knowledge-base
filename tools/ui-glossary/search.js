/**
 * 跨端 UI 专业名词搜索引擎（零依赖）
 * - 支持空格多词 AND 组合搜索（如 "微信 底部"、"日历 颜色"）
 * - 内置口语症状/痛点同义词索引 + 自动并入 DATA.PHRASEBOOK
 * - 支持按屏幕位置反查（顶部 / 底部 / 侧边 / 弹窗浮层 / 列表内 / 样式手势）
 * - 相关性排序（标题 > 俗称/英文 > 痛点同义词 > 官方 API > 软件案例 > 正文）
 * - 跨版本 & 跨平台兜底统计（在手机端精简版搜 "VS Code" 提示去桌面端查看）
 */
window.UI_GLOSSARY_SEARCH = (() => {
  const POSITIONS = [
    { id: "all", label: "全部位置" },
    { id: "top", label: "顶部" },
    { id: "bottom", label: "底部" },
    { id: "side", label: "侧边" },
    { id: "overlay", label: "弹窗浮层" },
    { id: "list", label: "列表与卡片" },
    { id: "style", label: "样式与手势" },
  ];

  // 口语/痛点同义词表（帮用户用自己的话说出来就能搜到专业名词）
  const SYNONYMS = {
    "status-bar": "顶上 时间 电量 信号 图标颜色 白条 黑条",
    "edge-to-edge": "白边 黑边 断层 沉浸 铺满 全屏 上下空白条 白边断层",
    "window-insets": "刘海 遮挡 避让 安全区 白边 空一截 边距",
    "ime-inset": "键盘 挡住 输入框 顶起来 打字 遮挡 键盘挡住 键盘挡输入框",
    "gesture-bar": "小白条 横杠 底部黑条 手势条 压住",
    "safe-area-cutout": "挖孔 灵动岛 刘海 摄像头 黑槽 挡字",
    "top-app-bar": "顶栏 标题栏 导航头 上面那一条 断层",
    "large-top-app-bar": "大标题 折叠 滚动缩小 设置页顶部",
    "bottom-nav-bar": "底栏 底部菜单 dock tabbar 频道 切换栏",
    "z-floating-nav-pill": "悬浮底栏 胶囊底栏 玻璃底栏",
    "navigation-drawer": "汉堡 侧边菜单 左滑菜单 三条杠",
    "z-responsive-drawer": "汉堡 三条杠 小屏菜单 手机菜单",
    "sidebar": "左侧栏 目录栏 折叠栏 会话列表",
    "segmented-control": "二选一 三选一 滑动胶囊 分段切换 明细日历",
    "tabs": "标签页 选项卡 下划线切换",
    "sticky-navbar": "吸顶 固定顶部 导航栏不动",
    "breadcrumb": "路径 层级 导航位置 斜杠",
    "back-button": "左上角 返回 箭头 退回",
    "bottom-sheet": "半屏 抽屉 底部弹出 上拉面板 评论区",
    "drag-handle": "短横条 抓手 拖动手柄 抽屉顶条",
    "scrim": "遮罩 蒙层 黑底 半透明 背景变暗",
    "dialog-modal": "弹窗 对话框 确认框 居中弹窗 提示框",
    "side-drawer": "右侧抽屉 滑出面板 侧边详情",
    "popover-flyout": "气泡 浮层 弹出层 拾色器",
    "tooltip": "悬停 提示 小黑条 鼠标放上去",
    "dropdown-menu": "下拉菜单 右键菜单 三个点 更多菜单",
    "accordion": "折叠 收起 展开 手风琴 思考过程",
    "search-bar": "搜索框 搜东西 放大镜 太高 太胖",
    "filter-chip": "胶囊 筛选标签 横排标签 分类按钮",
    "stepper": "加减号 步进器 数量 购物车 +-",
    "switch-toggle": "开关 拨动 打开关闭",
    "checkbox-radio": "勾选框 单选框 多选 打勾",
    "slider": "滑块 拖条 音量 进度 亮度",
    "fab": "加号 悬浮按钮 右下角 圆按钮 新建按钮",
    "icon-button": "纯图标 按钮 点不准 太小",
    "command-palette": "快捷键 搜索命令 cmdk ctrlk",
    "z-overflow-menu": "三个点 省略号 更多操作 溢出",
    "z-loading-button": "转圈 提交中 重复点击 禁用",
    "badge-pill": "小红点 角标 未读数 状态标签 彩色胶囊 小红点角标",
    "snackbar-toast": "轻提示 黑条 底部提示 自动消失 浮条",
    "snackbar-undo": "撤销 后悔 恢复",
    "banner-infobar": "横幅 警告条 顶部提醒 离线",
    "empty-state": "空状态 白屏 没数据 暂无数据",
    "skeleton": "骨架屏 加载占位 灰条",
    "error-state": "报错 失败 重试 404 断网",
    "callout-box": "提示块 暖杏 左竖条 高亮块",
    "progress-stepper-inline": "思考中 转圈 等待 折叠条 延迟",
    "loading-overlay": "请勿退出 锁屏加载 恢复中",
    "z-toast-dismiss": "重叠 刷屏 连点 提示堆叠",
    "z-confirmation-copy": "确定 取消 文案 动词 删除确认",
    "z-empty-filter-reset": "重置 清空筛选 恢复全部",
    "z-filter-count": "数量 角标 克制 数字太多",
    "z-nav-guard": "未保存 红点 离开拦截",
    "calendar-grid": "日历 月历 格子 跨月 灰显 日历色块",
    "event-dot": "圆点 小点 日历标记 太小看不见",
    "chat-bubble": "气泡 对话框 圆角不统一 矩形 聊天",
    "virtual-list": "卡顿 长列表 一万条 流畅",
    "infinite-scroll-sentinel": "触底 滚底 锚点 加载更多",
    "margin-padding-gap": "边距 间距 太挤 贴边 留白",
    "corner-radius": "圆角 不统一 矩形 直角 弧度 圆角统一",
    "hairline-divider": "分割线 细线 黑线 边框太重",
    "font-weight-cjk": "加粗 粗体 半粗 看不出来 字体太细",
    "tabular-numerals": "数字 抖动 晃动 对齐 等宽 金额",
    "tinted-wash": "浅底 柔底 颜色太刺眼 色块",
    "ellipsis": "省略号 截断 三个点 挤走按钮",
    "whitespace": "太挤 拥挤 呼吸感 留白",
    "z-icon-system": "图标 不统一 描边 填充 emoji",
    "z-color-blind-safe": "色弱 颜色区分 红绿色盲",
    "z-content-padding": "挡住最后一条 底部留白 被fab挡",
    "z-divider-inset": "分割线内缩 穿过图标 微信行线",
    "touch-target": "点不准 热区 太小 误触 48dp",
    "programmatic-vs-drag": "自动滚底 键盘被收起 拖拽 误触发",
    "pull-to-refresh": "下拉刷新 转圈 顶部拽",
    "swipe-action": "左滑 删除 右滑 滑动操作",
    "focus-ring": "焦点框 蓝框 tab键",
    "draft-persistence": "草稿 切页消失 暂存 没发出去",
    "z-swipe-back": "侧滑返回 左边缘 滑回去",
    "z-scroll-to-top": "回顶部 回今天 一键返回",
    "z-keyboard-dismiss": "收键盘 隐藏键盘 挡回答 返回键",
  };

  // 按屏幕位置归类，供「按位置反查」快速筛出目标控件
  const POS_MAP = {
    top: new Set([
      "status-bar", "safe-area-cutout", "sticky-header", "top-app-bar", "large-top-app-bar",
      "sticky-navbar", "breadcrumb", "back-button", "title-bar", "menu-bar",
      "global-header-actions", "window-controls-spacer", "toolbar-command-bar", "tabs",
      "segmented-control", "segmented-tabs-web", "banner-infobar", "pull-to-refresh",
      "trailing-action-pill", "search-bar", "z-scroll-to-top", "z-nav-guard",
    ]),
    bottom: new Set([
      "gesture-bar", "ime-inset", "bottom-nav-bar", "app-bar-bottom", "z-floating-nav-pill",
      "desktop-status-bar", "bottom-panel-dock", "fab", "mini-player", "snackbar-toast",
      "snackbar-undo", "bottom-sheet", "standard-bottom-sheet", "z-modal-sheet-detent",
      "z-action-sheet-dest", "pagination", "infinite-scroll-sentinel", "z-content-padding",
      "z-toast-stack", "z-toast-dismiss", "z-keyboard-dismiss", "drag-handle",
    ]),
    side: new Set([
      "navigation-rail", "navigation-drawer", "sidebar", "activity-bar", "anchor-toc",
      "side-drawer", "inspector-panel", "split-pane", "master-detail", "z-responsive-drawer",
      "window-resize-sash", "z-swipe-back",
    ]),
    overlay: new Set([
      "scrim", "dialog-modal", "popover-flyout", "tooltip", "dropdown-menu", "teaching-tip",
      "command-palette", "floating-toolbar", "window-sheet-macos", "z-stepper-panel",
      "notification-shade-card", "loading-overlay", "z-overflow-menu", "z-index-layer",
      "z-confirmation-copy", "bulk-action-bar",
    ]),
    list: new Set([
      "card", "list-item", "data-table", "tree-view", "calendar-grid", "event-dot",
      "carousel", "kpi-stat-card", "chat-bubble", "avatar-group", "thumbnail", "code-block",
      "virtual-list", "z-pin-to-top", "z-table-sticky-col", "accordion", "filter-chip",
      "assist-chip", "input-chip", "chip-group-overflow", "filter-bar-table", "radio-card-grid",
      "text-field", "stepper", "switch-toggle", "checkbox-radio", "slider", "date-time-picker",
      "combobox", "inline-edit", "z-multi-select-dropdown", "badge-pill", "callout-box",
      "empty-state", "skeleton", "error-state", "empty-prompt-card", "progress-stepper-inline",
      "progress-indicator", "button-hierarchy", "icon-button", "text-link-chevron", "z-loading-button",
      "stepper-wizard", "z-empty-filter-reset", "z-context-hint", "z-filter-count", "keyboard-shortcut-kbd",
    ]),
    style: new Set([
      "edge-to-edge", "window-insets", "main-content", "responsive-breakpoint", "app-shell",
      "surface", "margin-padding-gap", "corner-radius", "hairline-divider", "font-weight-cjk",
      "tabular-numerals", "tinted-wash", "ellipsis", "elevation-shadow", "acrylic-mica",
      "line-height", "type-scale", "dynamic-type", "visual-hierarchy", "whitespace",
      "semantic-color", "dark-mode", "css-grid-flex", "z-clip-overflow", "z-icon-system",
      "selection-state", "divider-section-title", "z-loading-skeleton-ratio", "z-color-blind-safe",
      "z-divider-inset", "touch-target", "programmatic-vs-drag", "swipe-action", "focus-ring",
      "keyboard-shortcuts", "haptics", "a11y-label", "spring-motion", "contrast-ratio",
      "draft-persistence", "optimistic-ui", "context-menu-hover", "drag-and-drop",
    ]),
  };

  function buildPhraseIndex(DATA) {
    const map = {};
    for (const p of (DATA.PHRASEBOOK || [])) {
      const hay = `${p.plain} ${p.terms} ${p.prompt}`.toLowerCase();
      for (const t of (DATA.TERMS || [])) {
        if (
          hay.includes(t.zh.toLowerCase()) ||
          hay.includes(t.en.toLowerCase().split(" ")[0].toLowerCase()) && t.en.length > 4
        ) {
          map[t.id] = (map[t.id] || "") + " " + p.plain;
        }
      }
    }
    return map;
  }

  function scoreTerm(t, tokens, examples, phraseMap) {
    if (!tokens.length) return 1;
    const zh = (t.zh || "").toLowerCase();
    const alias = (t.alias || "").toLowerCase();
    const en = (t.en || "").toLowerCase();
    const syn = ((SYNONYMS[t.id] || "") + " " + (phraseMap[t.id] || "")).toLowerCase();
    const api = `${t.android || ""} ${t.ios || ""} ${t.web || ""} ${t.desktop || ""}`.toLowerCase();
    const ex = (examples[t.id] || []).join(" ").toLowerCase();
    const plain = (t.plain || "").toLowerCase();
    const all = `${zh} ${alias} ${en} ${syn} ${api} ${ex} ${plain}`;
    const compactAll = all.replace(/\s+/g, "");

    let total = 0;
    for (const tok of tokens) {
      if (all.includes(tok)) {
        if (zh === tok) total += 100;
        else if (zh.includes(tok)) total += 60;
        else if (en.includes(tok) || alias.includes(tok)) total += 40;
        else if (syn.includes(tok)) total += 28;
        else if (api.includes(tok)) total += 20;
        else if (ex.includes(tok)) total += 14;
        else total += 6;
      } else if (compactAll.includes(tok)) {
        total += 22;
      } else if (/^[\u4e00-\u9fff]{4,}$/.test(tok)) {
        const bgs = new Set();
        for (let i = 0; i < tok.length - 1; i++) bgs.add(tok.slice(i, i + 2));
        let hits = 0;
        for (const bg of bgs) if (compactAll.includes(bg)) hits++;
        if (bgs.size && hits / bgs.size >= 0.6) {
          total += Math.round((hits / bgs.size) * 18);
        } else {
          return 0;
        }
      } else {
        return 0; // 多词 AND 必须全部命中
      }
    }
    return total;
  }

  function matchesPos(termId, posId) {
    if (!posId || posId === "all") return true;
    const set = POS_MAP[posId];
    return set ? set.has(termId) : true;
  }

  function search(DATA, EXAMPLES, opts) {
    const {
      query = "",
      platform = "mobile",
      tier = "quick",
      category = "all",
      position = "all",
      onlyFavs = false,
      favSet = new Set(),
    } = opts || {};

    const tokens = String(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
    const phraseMap = buildPhraseIndex(DATA);
    const scored = [];
    let otherTierCount = 0;
    const otherPlatforms = { mobile: 0, web: 0, desktop: 0 };

    for (const t of DATA.TERMS) {
      if (onlyFavs && !favSet.has(t.id)) continue;
      const s = scoreTerm(t, tokens, EXAMPLES || {}, phraseMap);
      if (s <= 0) continue;

      // 统计跨平台兜底命中
      if (tokens.length) {
        for (const p of (t.platforms || [])) {
          if (p !== platform) otherPlatforms[p]++;
        }
      }

      if (!t.platforms.includes(platform)) continue;
      if (!matchesPos(t.id, position)) continue;
      if (category !== "all" && t.category !== category) continue;

      if (tier === "quick" && t.tier !== "quick") {
        otherTierCount++;
        continue;
      }
      scored.push({ term: t, score: s });
    }

    if (tokens.length) {
      scored.sort((a, b) => b.score - a.score);
    }

    return {
      items: scored.map((x) => x.term),
      tokens,
      otherTierCount,
      otherPlatforms,
    };
  }

  return { POSITIONS, SYNONYMS, POS_MAP, search, matchesPos };
})();
