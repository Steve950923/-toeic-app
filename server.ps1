param(
  [int]$Port = 8080,
  [switch]$SelfTest
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$MimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/manifest+json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.ico'  = 'image/x-icon'
}

$Listener = New-Object System.Net.HttpListener
$PrefixLocal = "http://localhost:$Port/"
$PrefixLan = "http://+:$Port/"

try {
  $Listener.Prefixes.Add($PrefixLan)
  $Listener.Start()
  $LanEnabled = $true
} catch {
  $Listener = New-Object System.Net.HttpListener
  $Listener.Prefixes.Add($PrefixLocal)
  $Listener.Start()
  $LanEnabled = $false
}

$LanIP = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' -and $_.InterfaceAlias -notlike '*Loopback*' } |
  Select-Object -First 1 -ExpandProperty IPAddress)

Write-Host ""
Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "  TOEIC 1/31 衝刺特訓 App 本機伺服器已啟動！" -ForegroundColor Green
Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "  電腦瀏覽： http://localhost:$Port/" -ForegroundColor Yellow
if ($LanEnabled -and $LanIP) {
  Write-Host "  手機/平板（同 Wi-Fi）： http://${LanIP}:$Port/" -ForegroundColor Green
} elseif ($LanIP) {
  Write-Host "  提示：若要手機連同一 Wi-Fi，請以「系統管理員身分」執行本批次檔，" -ForegroundColor DarkYellow
  Write-Host "        或將整個 toeic-app 資料夾拖曳到 https://app.netlify.com/drop 免費上線！" -ForegroundColor DarkYellow
}
Write-Host "  按 Ctrl+C 即可關閉伺服器。"
Write-Host ""

if (-not $SelfTest) {
  Start-Process "http://localhost:$Port/"
}

try {
  $Handled = 0
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $ReqPath = $Context.Request.Url.AbsolutePath
    if ($ReqPath -eq '/') { $ReqPath = '/index.html' }
    $RelPath = $ReqPath.TrimStart('/').Replace('/', '\')
    $FullPath = Join-Path $Root $RelPath
    $ResolvedRoot = (Resolve-Path $Root).Path

    $Resp = $Context.Response
    if ((Test-Path $FullPath -PathType Leaf) -and ((Resolve-Path $FullPath).Path.StartsWith($ResolvedRoot))) {
      $Ext = [System.IO.Path]::GetExtension($FullPath).ToLower()
      $Resp.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { 'application/octet-stream' }
      $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
      $Resp.ContentLength64 = $Bytes.Length
      $Resp.OutputStream.Write($Bytes, 0, $Bytes.Length)
    } else {
      $Resp.StatusCode = 404
      $Msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $Resp.OutputStream.Write($Msg, 0, $Msg.Length)
    }
    $Resp.OutputStream.Close()
    $Handled += 1
    if ($SelfTest -and $Handled -ge 2) { break }
  }
} finally {
  $Listener.Stop()
}
