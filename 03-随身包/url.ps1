# 打印手机可用的网址（IP 会变，所以每次现算）
$ips = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' }
Write-Output '=== phone URLs (same WiFi -> first one) ==='
foreach($x in $ips){
  $tag = ''
  if ($x.InterfaceAlias -like '*WLAN*') { $tag = '<- phone on same WiFi' }
  elseif ($x.InterfaceAlias -like '*Tailscale*') { $tag = '<- phone with Tailscale (cross-network)' }
  elseif ($x.InterfaceAlias -like '*Radmin*') { $tag = '<- phone with Radmin VPN' }
  Write-Output ('  http://' + $x.IPAddress + ':8088/quiz.html   [' + $x.InterfaceAlias + '] ' + $tag)
}
Write-Output ''
$c = Get-NetTCPConnection -LocalPort 8088 -State Listen -ErrorAction SilentlyContinue
if($c){ Write-Output 'server: RUNNING' } else { Write-Output 'server: NOT RUNNING  -- start it: node C:\C学习\03-随身包\serve.mjs' }
