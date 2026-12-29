$ErrorActionPreference = 'Stop'
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$vbs = Join-Path $dir 'Vibe Coding UI 词典.vbs'
$ico = Join-Path $dir 'app-icon.ico'
$desktop = [Environment]::GetFolderPath('Desktop')
$lnkPath = Join-Path $desktop 'Vibe Coding UI 词典.lnk'

$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($lnkPath)
$sc.TargetPath = 'wscript.exe'
$sc.Arguments = "`"$vbs`""
$sc.WorkingDirectory = $dir
if (Test-Path $ico) {
  $sc.IconLocation = "$ico,0"
}
$sc.Description = 'Vibe Coding UI 词典（跨端专业名词可视化工作台 + 截图标注 AI 识图）'
$sc.Save()

Write-Host "已创建桌面快捷方式：$lnkPath"
