$ErrorActionPreference = 'Stop'
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$basePort = if ($env:PORT) { [int]$env:PORT } else { 4173 }

function Test-GlossaryServer {
  param([int]$Port)
  try {
    $r = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/api/config-status" -UseBasicParsing -TimeoutSec 1
    if ($r.StatusCode -eq 200 -and $r.Content -match '"proxy"\s*:\s*true') {
      return 'glossary'
    }
    return 'other'
  } catch {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
      $ar = $client.BeginConnect('127.0.0.1', $Port, $null, $null)
      $connected = $ar.AsyncWaitHandle.WaitOne(120, $false)
      if ($connected -and $client.Connected) {
        $client.Close()
        return 'other'
      }
      $client.Close()
      return 'free'
    } catch {
      return 'free'
    }
  }
}

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
  $offlinePath = Join-Path $dir 'v2.html'
  Start-Process $offlinePath
  try {
    $wsh = New-Object -ComObject WScript.Shell
    [void]$wsh.Popup("已以离线模式打开 Vibe Coding UI 词典。`n安装 Node.js 20+ 后再次双击启动，即可解锁本机零跨域 AI 标注识图与配置持久化。", 6, "Vibe Coding UI 词典", 64)
  } catch {}
  exit 0
}

$selectedPort = $null
$needStart = $false
for ($p = $basePort; $p -le ($basePort + 12); $p++) {
  $st = Test-GlossaryServer -Port $p
  if ($st -eq 'glossary') {
    $selectedPort = $p
    $needStart = $false
    break
  }
  if ($st -eq 'free') {
    $selectedPort = $p
    $needStart = $true
    break
  }
}
if (-not $selectedPort) {
  throw "端口 $basePort..$($basePort + 12) 均被占用，请关闭多余服务后重试。"
}

$url = "http://127.0.0.1:$selectedPort/v2.html"
$serverProc = $null
if ($needStart) {
  $env:PORT = "$selectedPort"
  $serverProc = Start-Process -FilePath $nodeCmd.Source -ArgumentList "`"$dir\serve.mjs`"" -WorkingDirectory $dir -WindowStyle Hidden -PassThru
  $ok = $false
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 150
    if ((Test-GlossaryServer -Port $selectedPort) -eq 'glossary') { $ok = $true; break }
  }
  if (-not $ok) {
    if ($serverProc -and -not $serverProc.HasExited) { Stop-Process -Id $serverProc.Id -Force }
    throw "本地服务未能在 $url 启动，请确认防火墙或端口未被拦截。"
  }
}

$browserCandidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)
$browser = $browserCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) {
  Start-Process $url
  exit 0
}

$profileDir = Join-Path $dir '.app-profile'
$appArgs = "--app=$url --user-data-dir=`"$profileDir`" --window-size=1480,920 --no-first-run"
$winProc = Start-Process -FilePath $browser -ArgumentList $appArgs -PassThru
$winProc.WaitForExit()

if ($serverProc -and -not $serverProc.HasExited) {
  Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
}
