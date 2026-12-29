#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
BASE_PORT="${PORT:-4173}"

# 让 Finder 双击启动时也能找到 Homebrew / Volta / nvm 安装的 Node.js
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.volta/bin:$PATH"
if [ -d "$HOME/.nvm/versions/node" ]; then
  LATEST_NVM="$(ls -1 "$HOME/.nvm/versions/node" 2>/dev/null | sort -V | tail -n 1 || true)"
  if [ -n "$LATEST_NVM" ] && [ -d "$HOME/.nvm/versions/node/$LATEST_NVM/bin" ]; then
    export PATH="$HOME/.nvm/versions/node/$LATEST_NVM/bin:$PATH"
  fi
fi

# 未安装 Node.js 时优雅降级为离线查阅模式
if ! command -v node >/dev/null 2>&1; then
  open "$DIR/v2.html"
  osascript -e 'display dialog "已以离线模式打开 Vibe Coding UI 词典。\n\n安装 Node.js 20+ 后再次双击启动，即可解锁本机零跨域 AI 标注识图与配置持久化。" with title "Vibe Coding UI 词典" buttons {"知道了"} default button 1 giving up after 8' >/dev/null 2>&1 || true
  exit 0
fi

# 检查端口状态：glossary | free | other
check_port() {
  local p="$1"
  if curl -fsS --max-time 1 "http://127.0.0.1:${p}/api/config-status" 2>/dev/null | grep -q '"proxy":true'; then
    echo "glossary"
    return
  fi
  if node -e "const n=require('net');const s=n.createConnection({host:'127.0.0.1',port:${p}});s.setTimeout(150);s.on('connect',()=>{s.destroy();process.exit(1)});s.on('timeout',()=>{s.destroy();process.exit(0)});s.on('error',()=>process.exit(0));" 2>/dev/null; then
    echo "free"
  else
    echo "other"
  fi
}

SELECTED_PORT=""
NEED_START=0
for p in $(seq "$BASE_PORT" $((BASE_PORT + 12))); do
  st="$(check_port "$p")"
  if [ "$st" = "glossary" ]; then
    SELECTED_PORT="$p"
    NEED_START=0
    break
  fi
  if [ "$st" = "free" ]; then
    SELECTED_PORT="$p"
    NEED_START=1
    break
  fi
done

if [ -z "$SELECTED_PORT" ]; then
  osascript -e "display alert \"Vibe Coding UI 词典\" message \"端口 ${BASE_PORT}..$((BASE_PORT + 12)) 均被占用，请关闭多余服务后重试。\"" >/dev/null 2>&1 || true
  exit 1
fi

URL="http://127.0.0.1:${SELECTED_PORT}/v2.html"
SERVER_PID=""
cleanup() {
  if [ -n "$SERVER_PID" ] && kill -0 "$SERVER_PID" >/dev/null 2>&1; then
    kill "$SERVER_PID" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT INT TERM

if [ "$NEED_START" -eq 1 ]; then
  PORT="$SELECTED_PORT" node "$DIR/serve.mjs" >/dev/null 2>&1 &
  SERVER_PID=$!
  READY=0
  for _ in $(seq 1 30); do
    if curl -fsS --max-time 1 "http://127.0.0.1:${SELECTED_PORT}/api/config-status" >/dev/null 2>&1; then
      READY=1
      break
    fi
    sleep 0.15
  done
  if [ "$READY" -ne 1 ]; then
    osascript -e "display alert \"Vibe Coding UI 词典\" message \"本地服务未能在 ${URL} 启动，请确认端口未被拦截。\"" >/dev/null 2>&1 || true
    exit 1
  fi
fi

# 优先使用独立应用窗口启动 Chromium 系浏览器；若仅装了 Safari 则回退系统默认浏览器
APP_BROWSER=""
for cand in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"; do
  if [ -x "$cand" ]; then
    APP_BROWSER="$cand"
    break
  fi
done

if [ -n "$APP_BROWSER" ]; then
  "$APP_BROWSER" \
    --app="$URL" \
    --user-data-dir="$DIR/.app-profile" \
    --window-size=1480,920 \
    --no-first-run >/dev/null 2>&1
else
  open "$URL"
  echo "本地服务运行中：${URL}"
  echo "按 Ctrl+C 或关闭本终端窗口即可停止服务。"
  if [ -n "$SERVER_PID" ]; then
    wait "$SERVER_PID"
  fi
fi
