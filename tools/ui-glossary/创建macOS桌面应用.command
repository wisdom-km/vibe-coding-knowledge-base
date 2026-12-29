#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
APP_PATH="$HOME/Desktop/Vibe Coding UI 词典.app"
LAUNCHER="$DIR/Vibe Coding UI 词典.command"

chmod +x "$LAUNCHER" 2>/dev/null || true

rm -rf "$APP_PATH"
mkdir -p "$APP_PATH/Contents/MacOS" "$APP_PATH/Contents/Resources"

cat > "$APP_PATH/Contents/Info.plist" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>Vibe Coding UI 词典</string>
  <key>CFBundleDisplayName</key>
  <string>Vibe Coding UI 词典</string>
  <key>CFBundleIdentifier</key>
  <string>io.github.wisdomkm.vibecoding.uiglossary</string>
  <key>CFBundleVersion</key>
  <string>1.1.0</string>
  <key>CFBundleShortVersionString</key>
  <string>1.1.0</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleExecutable</key>
  <string>launch</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>LSMinimumSystemVersion</key>
  <string>12.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
EOF

# 使用 macOS 内置 sips + iconutil 生成 Retina 多分辨率 AppIcon.icns
if [ -f "$DIR/app-icon.png" ] && command -v sips >/dev/null 2>&1 && command -v iconutil >/dev/null 2>&1; then
  TMP_ICONSET="$(mktemp -d)/AppIcon.iconset"
  mkdir -p "$TMP_ICONSET"
  for sz in 16 32 128 256 512; do
    sips -z "$sz" "$sz" "$DIR/app-icon.png" --out "$TMP_ICONSET/icon_${sz}x${sz}.png" >/dev/null 2>&1 || true
    dsz=$((sz * 2))
    if [ "$dsz" -le 1024 ]; then
      sips -z "$dsz" "$dsz" "$DIR/app-icon.png" --out "$TMP_ICONSET/icon_${sz}x${sz}@2x.png" >/dev/null 2>&1 || true
    fi
  done
  iconutil -c icns "$TMP_ICONSET" -o "$APP_PATH/Contents/Resources/AppIcon.icns" >/dev/null 2>&1 || true
  rm -rf "$(dirname "$TMP_ICONSET")"
fi

cat > "$APP_PATH/Contents/MacOS/launch" <<EOF
#!/usr/bin/env bash
exec "${LAUNCHER}"
EOF
chmod +x "$APP_PATH/Contents/MacOS/launch"

echo "已创建 macOS 桌面应用：${APP_PATH}"
osascript -e 'display dialog "已创建 macOS 桌面应用：\n~/Desktop/Vibe Coding UI 词典.app\n\n以后直接双击桌面图标即可启动！" with title "Vibe Coding UI 词典" buttons {"好的"} default button 1' >/dev/null 2>&1 || true
