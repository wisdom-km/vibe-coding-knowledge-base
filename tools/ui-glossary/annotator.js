/**
 * 截图标注画板（零外部依赖 Canvas）
 * - 支持：红箭头（arrow）、红框（rect）、①②③ 序号点（pin）
 * - 高对比红底白描边，在浅色/深色截图中都一眼看清
 * - 导出合成后的 JPEG DataURL（≤1280px）供多模态 API 识别或免 Key 下载
 */
window.UI_GLOSSARY_ANNOTATOR = (() => {
  function create(container, onChange) {
    let img = null;
    let tool = "arrow"; // arrow | rect | pin
    let shapes = []; // { type, x1, y1, x2, y2, n }
    let drawing = false;
    let draft = null;
    let viewMode = "fit"; // fit | fill

    container.innerHTML = `
      <div class="ann-bar">
        <div class="ann-tools">
          <button type="button" class="ann-btn active" data-tool="arrow">↗ 红箭头</button>
          <button type="button" class="ann-btn" data-tool="rect">▢ 红框</button>
          <button type="button" class="ann-btn" data-tool="pin">① 标点</button>
        </div>
        <div class="ann-tools">
          <button type="button" class="ann-btn" data-act="fit" title="切换适应窗口或铺满宽度">铺满宽度</button>
          <button type="button" class="ann-btn" data-act="undo">撤销</button>
          <button type="button" class="ann-btn" data-act="clear">清空</button>
          <button type="button" class="ann-btn" data-act="download">下载标注图</button>
        </div>
      </div>
      <div class="ann-canvas-wrap">
        <canvas class="ann-canvas"></canvas>
      </div>
      <div class="ann-hint">在图上按住拖动即可画箭头或红框，点「标点」直接点击放 ①②③；清空后可重新上传或粘贴截图。</div>
    `;

    const wrapEl = container.querySelector(".ann-canvas-wrap");
    const canvas = container.querySelector(".ann-canvas");
    const ctx = canvas.getContext("2d");
    const fitBtn = container.querySelector('[data-act="fit"]');

    function applyDisplaySize() {
      if (!img) return;
      if (fitBtn) fitBtn.textContent = viewMode === "fit" ? "铺满宽度" : "适应窗口";
      if (viewMode === "fill") {
        wrapEl.classList.add("zoom-100");
        canvas.style.width = "100%";
        canvas.style.height = "auto";
        return;
      }
      wrapEl.classList.remove("zoom-100");
      const availW = Math.max(120, wrapEl.clientWidth - 16);
      const availH = Math.max(120, wrapEl.clientHeight - 16);
      if (canvas.width <= 0 || canvas.height <= 0) return;
      const k = Math.min(availW / canvas.width, availH / canvas.height);
      canvas.style.width = `${Math.max(1, Math.round(canvas.width * k))}px`;
      canvas.style.height = `${Math.max(1, Math.round(canvas.height * k))}px`;
    }

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => {
        if (img) applyDisplaySize();
      }).observe(wrapEl);
    }
    window.addEventListener("resize", () => {
      if (img) applyDisplaySize();
    });

    function setTool(next) {
      tool = next;
      container.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === next));
    }

    function nextPinNum() {
      return shapes.filter((s) => s.type === "pin").length + 1;
    }

    function drawArrow(c, x1, y1, x2, y2, scale) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 6) return;
      const head = Math.max(14, Math.min(26, len * 0.28)) * scale;
      const ang = Math.atan2(dy, dx);
      const stroke = (color, w) => {
        c.strokeStyle = color;
        c.lineWidth = w;
        c.lineCap = "round";
        c.lineJoin = "round";
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.moveTo(x2, y2);
        c.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
        c.moveTo(x2, y2);
        c.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
        c.stroke();
      };
      stroke("#FFFFFF", 6.5 * scale);
      stroke("#E02D24", 3.6 * scale);
    }

    function drawRect(c, x1, y1, x2, y2, scale) {
      const rx = Math.min(x1, x2);
      const ry = Math.min(y1, y2);
      const rw = Math.abs(x2 - x1);
      const rh = Math.abs(y2 - y1);
      if (rw < 4 || rh < 4) return;
      c.lineJoin = "round";
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = 6 * scale;
      c.strokeRect(rx, ry, rw, rh);
      c.strokeStyle = "#E02D24";
      c.lineWidth = 3.2 * scale;
      c.strokeRect(rx, ry, rw, rh);
    }

    function drawPin(c, x, y, n, scale) {
      const rad = 14 * scale;
      c.beginPath();
      c.arc(x, y, rad, 0, Math.PI * 2);
      c.fillStyle = "#E02D24";
      c.fill();
      c.lineWidth = 2.8 * scale;
      c.strokeStyle = "#FFFFFF";
      c.stroke();
      c.fillStyle = "#FFFFFF";
      c.font = `700 ${Math.round(14 * scale)}px -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(n), x, y + 0.5 * scale);
    }

    function render() {
      if (!img) return;
      const w = canvas.width;
      const h = canvas.height;
      const scale = Math.max(0.9, Math.max(w, h) / 860);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      const all = draft ? [...shapes, draft] : shapes;
      for (const s of all) {
        if (s.type === "arrow") drawArrow(ctx, s.x1, s.y1, s.x2, s.y2, scale);
        else if (s.type === "rect") drawRect(ctx, s.x1, s.y1, s.x2, s.y2, scale);
        else if (s.type === "pin") drawPin(ctx, s.x1, s.y1, s.n, scale);
      }
    }

    function pointFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (!img) return;
      const pt = pointFromEvent(e);
      if (tool === "pin") {
        shapes.push({ type: "pin", x1: pt.x, y1: pt.y, n: nextPinNum() });
        render();
        onChange && onChange({ count: shapes.length, hasImage: true });
        return;
      }
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      draft = { type: tool, x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
      render();
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing || !draft) return;
      const pt = pointFromEvent(e);
      draft.x2 = pt.x;
      draft.y2 = pt.y;
      render();
    });

    const endDraw = () => {
      if (!drawing || !draft) return;
      drawing = false;
      if (Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 8) {
        shapes.push(draft);
        onChange && onChange({ count: shapes.length, hasImage: true });
      }
      draft = null;
      render();
    };
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);

    container.querySelectorAll("[data-tool]").forEach((b) => {
      b.addEventListener("click", () => setTool(b.dataset.tool));
    });
    container.querySelectorAll("[data-act]").forEach((b) => {
      b.addEventListener("click", () => {
        const act = b.dataset.act;
        if (act === "fit") {
          viewMode = viewMode === "fit" ? "fill" : "fit";
          applyDisplaySize();
        } else if (act === "undo") {
          shapes.pop();
          render();
          onChange && onChange({ count: shapes.length, hasImage: !!img });
        } else if (act === "clear") {
          shapes = [];
          render();
          onChange && onChange({ count: 0, hasImage: !!img });
        } else if (act === "download") {
          if (!img) return;
          const url = exportMergedDataUrl(1280, 0.9);
          const a = document.createElement("a");
          a.href = url;
          a.download = "ui-annotated.jpg";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
      });
    });

    function loadFile(file) {
      return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith("image/")) return reject(new Error("请选择图片文件"));
        const fr = new FileReader();
        fr.onerror = () => reject(new Error("读取图片失败"));
        fr.onload = () => {
          const im = new Image();
          im.onerror = () => reject(new Error("无法解析该图片"));
          im.onload = () => {
            const maxSide = 1280;
            let { width, height } = im;
            if (width > maxSide || height > maxSide) {
              const k = Math.min(maxSide / width, maxSide / height);
              width = Math.round(width * k);
              height = Math.round(height * k);
            }
            img = im;
            canvas.width = width;
            canvas.height = height;
            shapes = [];
            draft = null;
            container.hidden = false;
            render();
            requestAnimationFrame(applyDisplaySize);
            onChange && onChange({ count: 0, hasImage: true });
            resolve({ width, height });
          };
          im.src = fr.result;
        };
        fr.readAsDataURL(file);
      });
    }

    function exportMergedDataUrl(maxSide = 1280, quality = 0.86) {
      if (!img) return "";
      render();
      if (canvas.width <= maxSide && canvas.height <= maxSide) {
        return canvas.toDataURL("image/jpeg", quality);
      }
      const k = Math.min(maxSide / canvas.width, maxSide / canvas.height);
      const off = document.createElement("canvas");
      off.width = Math.round(canvas.width * k);
      off.height = Math.round(canvas.height * k);
      off.getContext("2d").drawImage(canvas, 0, 0, off.width, off.height);
      return off.toDataURL("image/jpeg", quality);
    }

    function clearImage() {
      img = null;
      shapes = [];
      draft = null;
      container.hidden = true;
      onChange && onChange({ count: 0, hasImage: false });
    }

    function getStats() {
      return {
        hasImage: !!img,
        total: shapes.length,
        arrows: shapes.filter((s) => s.type === "arrow").length,
        rects: shapes.filter((s) => s.type === "rect").length,
        pins: shapes.filter((s) => s.type === "pin").length,
      };
    }

    return { loadFile, exportMergedDataUrl, clearImage, getStats, setTool, refit: applyDisplaySize };
  }

  return { create };
})();
