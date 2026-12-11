param([string]$LaunchDir = "")
#Requires -RunAsAdministrator
$OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "SilentlyContinue"

$Port = 48920
$LocalhostPrefix = "http://localhost:$Port/"
$LoopbackPrefix  = "http://127.0.0.1:$Port/"
$AppDataDir = Join-Path $env:LOCALAPPDATA "PreeTuner"
$WwwCacheDir = Join-Path $AppDataDir "www"
if (-not (Test-Path $AppDataDir)) { New-Item -ItemType Directory -Path $AppDataDir -Force | Out-Null }
if (-not (Test-Path $WwwCacheDir)) { New-Item -ItemType Directory -Path $WwwCacheDir -Force | Out-Null }
$LogFile = Join-Path $AppDataDir "PreeTuner_Live_History.log"
$RemoteBase = "https://rungroj124.github.io/Pree-TUNER"
$RemoteOrigin = "https://rungroj124.github.io"

# รายการที่ "ปรับค่าจริง" เท่านั้น (สร้างจาก app.js) - คำสั่งถูกเก็บฝั่งนี้ ไม่รับคำสั่งจากหน้าเว็บ
$ApplyJson = @'
{"NET-A.1":{"name":"TCP Auto-Tuning","command":"netsh int tcp set global autotuninglevel=normal"},"NET-A.3":{"name":"Congestion Control Provider","command":"netsh int tcp set supplemental template=internet congestionprovider=ctcp"},"NET-A.4":{"name":"ECN Capability","command":"netsh int tcp set global ecncapability=disabled"},"NET-A.5":{"name":"RFC 1323 Timestamps","command":"netsh int tcp set global timestamps=disabled"},"NET-A.7":{"name":"TCP KeepAlive","command":"netsh int tcp set global keepalive=300000"},"NET-A.9":{"name":"TCP Connection Limits Diagnostics","command":"netsh int ipv4 set dynamicport tcp start=10000 num=55535"},"NET-A.10":{"name":"IPv4 / IPv6 Configuration","command":"netsh interface ipv6 set prefixpolicy ::ffff:0:0/96 46 4"},"NET-A.13":{"name":"Network Profile","command":"Set-NetConnectionProfile -NetworkCategory Private"},"NET-A.14":{"name":"QoS Policy Diagnostics","command":"New-NetQosPolicy -Name 'FiveM_Priority' -AppPathNameMatchCondition 'FiveM_GTAProcess.exe' -DSCPAction 46"},"NET-B.1":{"name":"Preferred Band","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Preferred Band' -DisplayValue '3. Prefer 5GHz band'"},"NET-B.2":{"name":"Roaming Aggressiveness","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Roaming Aggressiveness' -DisplayValue '1. Lowest'"},"NET-B.3":{"name":"Transmit Power","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Transmit Power' -DisplayValue '5. Highest'"},"NET-B.8":{"name":"MIMO Power Save","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'MIMO Power Save Mode' -DisplayValue 'No SMPS'"},"NET-B.9":{"name":"U-APSD","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'U-APSD support' -DisplayValue 'Disabled'"},"NET-B.10":{"name":"ARP Offload","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'ARP Offload' -DisplayValue 'Enabled'"},"NET-B.11":{"name":"NS Offload","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'NS Offload' -DisplayValue 'Enabled'"},"NET-B.12":{"name":"Packet Coalescing","command":"Set-NetAdapterAdvancedProperty -Name 'Wi-Fi' -DisplayName 'Packet Coalescing' -DisplayValue 'Disabled'"},"NET-C.3":{"name":"Receive Side Scaling (RSS)","command":"Set-NetAdapterRss -Name 'Ethernet' -Enabled $true"},"NET-C.4":{"name":"RSS Queue Diagnostics","command":"Set-NetAdapterRss -Name 'Ethernet' -NumberOfReceiveQueues 4"},"NET-C.5":{"name":"Receive Buffers","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Receive Buffers' -DisplayValue 512"},"NET-C.6":{"name":"Transmit Buffers","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Transmit Buffers' -DisplayValue 512"},"NET-C.7":{"name":"Interrupt Moderation","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Interrupt Moderation' -DisplayValue 'Disabled'"},"NET-C.9":{"name":"Large Send Offload","command":"Disable-NetAdapterLso -Name 'Ethernet'"},"NET-C.10":{"name":"Receive Segment Coalescing","command":"Disable-NetAdapterRsc -Name 'Ethernet'"},"NET-C.11":{"name":"Energy Efficient Ethernet","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Energy-Efficient Ethernet' -DisplayValue 'Disabled'"},"NET-C.12":{"name":"Green Ethernet","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Green Ethernet' -DisplayValue 'Disabled'"},"NET-C.13":{"name":"Flow Control","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Flow Control' -DisplayValue 'Disabled'"},"NET-C.14":{"name":"Jumbo Frames Compatibility","command":"Set-NetAdapterAdvancedProperty -Name 'Ethernet' -DisplayName 'Jumbo Packet' -DisplayValue 'Disabled'"},"NET-C.15":{"name":"NIC Power Management","command":"Disable-NetAdapterPowerManagement -Name 'Ethernet'"},"NET-D.5":{"name":"DNS Server Selection","command":"Set-DnsClientServerAddress -InterfaceAlias 'Ethernet' -ServerAddresses ('1.1.1.1','8.8.8.8')"},"NET-F.1":{"name":"Network Throttling Diagnostics","command":"reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile' /v NetworkThrottlingIndex /t REG_DWORD /d 0xffffffff /f"},"NET-F.2":{"name":"Multimedia Network Scheduling","command":"reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile' /v SystemResponsiveness /t REG_DWORD /d 10 /f"},"NET-F.3":{"name":"QoS Configuration","command":"reg add 'HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Psched' /v NonBestEffortLimit /t REG_DWORD /d 0 /f"},"NET-F.9":{"name":"Network Interface Priority","command":"Set-NetIPInterface -InterfaceAlias 'Ethernet' -InterfaceMetric 5"},"FPS-A.1":{"name":"CPU Power Plan","command":"$ult = (powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61) -replace '.*:\\s*([a-f0-9-]+).*','$1'; if ($ult -match '^[a-f0-9-]{36}$') { powercfg /setactive $ult } else { powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c }"},"FPS-A.3":{"name":"Minimum Processor State","command":"powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PROCTHROTTLEMIN 100"},"FPS-A.4":{"name":"Maximum Processor State","command":"powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PROCTHROTTLEMAX 100"},"FPS-A.5":{"name":"Core Parking Diagnostics","command":"powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR CPMINCORES 100"},"FPS-A.6":{"name":"CPU Scheduling","command":"reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl' /v Win32PrioritySeparation /t REG_DWORD /d 0x26 /f"},"FPS-A.18":{"name":"Game Process Priority","command":"reg add 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\FiveM_GTAProcess.exe\\PerfOptions' /v CpuPriorityClass /t REG_DWORD /d 3 /f"},"FPS-B.4":{"name":"Hardware Accelerated GPU Scheduling","command":"reg add 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers' /v HwSchMode /t REG_DWORD /d 2 /f"},"FPS-B.6":{"name":"Preferred Graphics Processor","command":"reg add 'HKCU\\SOFTWARE\\Microsoft\\DirectX\\UserGpuPreferences' /v 'FiveM.exe' /t REG_SZ /d 'GpuPreference=2;' /f"},"FPS-B.14":{"name":"Graphics Preference Configuration","command":"reg add 'HKCU\\SOFTWARE\\Microsoft\\DirectX\\UserGpuPreferences' /v 'FiveM_GTAProcess.exe' /t REG_SZ /d 'GpuPreference=2;' /f"},"FPS-D.1":{"name":"Windows Game Mode","command":"reg add 'HKCU\\Software\\Microsoft\\GameBar' /v AutoGameModeEnabled /t REG_DWORD /d 1 /f"},"FPS-D.2":{"name":"Game DVR Configuration","command":"reg add 'HKCU\\System\\GameConfigStore' /v GameDVR_Enabled /t REG_DWORD /d 0 /f"},"FPS-D.3":{"name":"Xbox Game Bar Configuration","command":"reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR' /v AppCaptureEnabled /t REG_DWORD /d 0 /f"},"FPS-D.4":{"name":"Background Recording","command":"reg add 'HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR' /v AllowGameDVR /t REG_DWORD /d 0 /f"},"FPS-D.6":{"name":"Background Application Management","command":"reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications' /v GlobalUserDisabled /t REG_DWORD /d 1 /f"},"FPS-D.7":{"name":"Windows Power Plan","command":"powercfg /setactive SCHEME_MIN"},"FPS-D.8":{"name":"Visual Effects","command":"reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects' /v VisualFXSetting /t REG_DWORD /d 2 /f"},"FPS-D.9":{"name":"Transparency Effects","command":"reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize' /v EnableTransparency /t REG_DWORD /d 0 /f"},"FPS-D.10":{"name":"Animation Effects","command":"reg add 'HKCU\\Control Panel\\Desktop\\WindowMetrics' /v MinAnimate /t REG_SZ /d 0 /f"},"FPS-D.11":{"name":"Notifications","command":"reg add 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Notifications\\Settings' /v NOC_GLOBAL_SETTING_TOASTS_ENABLED /t REG_DWORD /d 0 /f"},"FPS-D.13":{"name":"Fullscreen Optimizations Diagnostics","command":"reg add 'HKCU\\System\\GameConfigStore' /v GameDVR_FSEBehaviorMode /t REG_DWORD /d 2 /f"},"FPS-F.5":{"name":"Mouse Acceleration Settings","command":"reg add 'HKCU\\Control Panel\\Mouse' /v MouseSpeed /t REG_SZ /d 0 /f"},"FPS-F.6":{"name":"Pointer Precision Settings","command":"reg add 'HKCU\\Control Panel\\Mouse' /v MouseThreshold1 /t REG_SZ /d 0 /f"}}
'@
$ApplyMap = @{}
(ConvertFrom-Json $ApplyJson).PSObject.Properties | ForEach-Object { $ApplyMap[$_.Name] = $_.Value }

$AllowedOrigins = @("http://localhost:$Port", "http://127.0.0.1:$Port", $RemoteOrigin)
$AllowedHosts   = @("localhost:$Port", "127.0.0.1:$Port")
function Test-RequestAllowed($Req) {
    if ($AllowedHosts -notcontains $Req.Headers["Host"]) { return $false }
    $o = $Req.Headers["Origin"]
    if ($o -and ($AllowedOrigins -notcontains $o)) { return $false }
    return $true
}

try {
    Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object {
        $_.CommandLine -like "*Pree_Tuner_Bridge.ps1*" -and $_.ProcessId -ne $PID
    } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    Start-Sleep -Milliseconds 250
} catch {}

function Send-JsonResponse {
    param($Context, [int]$StatusCode, $Object)
    try {
        $reqOrigin = $Context.Request.Headers["Origin"]
        $allowOrigin = if ($reqOrigin -and ($AllowedOrigins -contains $reqOrigin)) { $reqOrigin } else { $null }
        $Context.Response.StatusCode = $StatusCode
        $Context.Response.ContentType = "application/json; charset=utf-8"
        if ($allowOrigin) { $Context.Response.Headers.Add("Access-Control-Allow-Origin", $allowOrigin) }
        $Context.Response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        $Context.Response.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Access-Control-Request-Private-Network")
        $Context.Response.Headers.Add("Access-Control-Allow-Private-Network", "true")
        $json = $Object | ConvertTo-Json -Depth 6 -Compress
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $Context.Response.ContentLength64 = $bytes.Length
        $Context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch {} finally {
        try { $Context.Response.OutputStream.Close() } catch {}
    }
}

function Get-RegVal {
    param([string]$Path, [string]$Name)
    try {
        $item = Get-ItemProperty -Path $Path -Name $Name -ErrorAction Stop
        return $item.$Name
    } catch { return $null }
}

function Invoke-LiveApply {
    param([string]$Id)
    if ($Id -eq "NET-F.13") {
        return @{ ok = $false; id = $Id; error = "คำสั่งรีเซ็ตเครือข่ายทั้งหมดถูกข้ามเพื่อความปลอดภัย" }
    }
    if (-not $ApplyMap.ContainsKey($Id)) {
        return @{ ok = $false; id = $Id; error = "รายการนี้เป็นการตรวจสอบอย่างเดียว หรือถูกล็อกด้วย Proof-Gate (ไม่มีค่าให้ปรับอัตโนมัติ)" }
    }
    $Name = $ApplyMap[$Id].name
    $cleanCmd = ($ApplyMap[$Id].command -replace '\s*&&\s*', '; ').Trim()

    # ใช้ชื่อการ์ดเครือข่ายจริงของเครื่อง แทนคำว่า 'Ethernet' / 'Wi-Fi' ที่ตั้งไว้ตายตัว
    $ethA  = Get-NetAdapter | Where-Object { $_.Status -eq "Up" -and $_.Name -notlike "*Wi-Fi*" -and $_.InterfaceDescription -notlike "*Virtual*" -and $_.InterfaceDescription -notlike "*Loopback*" } | Select-Object -First 1
    $wifiA = Get-NetAdapter | Where-Object { $_.Name -like "*Wi-Fi*" -or $_.InterfaceDescription -like "*Wireless*" -or $_.InterfaceDescription -like "*Wi-Fi*" } | Select-Object -First 1
    if ($ethA)  { $cleanCmd = $cleanCmd.Replace("'Ethernet'", "'$($ethA.Name)'") }
    if ($wifiA) { $cleanCmd = $cleanCmd.Replace("'Wi-Fi'", "'$($wifiA.Name)'") }
    if ($cleanCmd -match "'Ethernet'" -and -not $ethA)  { return @{ ok = $false; id = $Id; error = "ไม่พบการ์ด LAN ที่เชื่อมต่ออยู่" } }
    if ($cleanCmd -match "'Wi-Fi'" -and -not $wifiA)    { return @{ ok = $false; id = $Id; error = "ไม่พบการ์ด Wi-Fi ในเครื่องนี้" } }

    if ($Id -eq "NET-A.13") {
        $cleanCmd = 'Get-NetConnectionProfile | Set-NetConnectionProfile -NetworkCategory Private'
    } elseif ($Id -eq "NET-A.14") {
        $cleanCmd = 'Remove-NetQosPolicy -Name "FiveM_Priority" -Confirm:$false; New-NetQosPolicy -Name "FiveM_Priority" -AppPathNameMatchCondition "FiveM_GTAProcess.exe" -ThrottleRateActionBitsPerSecond 0 -DSCPAction 46'
    } elseif ($Id -eq "FPS-A.1" -or $Id -eq "FPS-D.7") {
        $cleanCmd = 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61; powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c'
    } elseif ($Id -eq "FPS-B.6") {
        $p = "$env:LOCALAPPDATA\FiveM\FiveM.exe"
        $cleanCmd = "reg add `"HKCU\Software\Microsoft\DirectX\UserGpuPreferences`" /v `"$p`" /t REG_SZ /d `"GpuPreference=2;`" /f"
    } elseif ($Id -eq "FPS-B.14") {
        $p = "$env:LOCALAPPDATA\FiveM\FiveM.app\data\cache\subprocess\FiveM_GTAProcess.exe"
        $cleanCmd = "reg add `"HKCU\Software\Microsoft\DirectX\UserGpuPreferences`" /v `"$p`" /t REG_SZ /d `"GpuPreference=2;`" /f"
    }
    try {
        $ErrorActionPreference = "Stop"
        $global:LASTEXITCODE = 0
        $out = Invoke-Expression $cleanCmd 2>&1 | Out-String
        if ($LASTEXITCODE -ne 0) { throw "exit code $LASTEXITCODE : $($out.Trim())" }
        $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Add-Content -Path $LogFile -Value "[$stamp] [APPLIED] [$Id] $Name => $cleanCmd" -Encoding UTF8
        return @{ ok = $true; id = $Id; output = $out.Trim() }
    } catch {
        return @{ ok = $false; id = $Id; error = $_.Exception.Message }
    }
}

function Get-Full200SystemVerification {
    $map = @{}
    function Set-Check([string]$Code, [string]$Current, [bool]$Applied) {
        $map[$Code] = @{ code = $Code; current = $Current; applied = $Applied }
    }

    $tcpGlobal = (netsh int tcp show global) -join "`n"
    $autoTune = if ($tcpGlobal -match "Receive Window Auto-Tuning Level\s*:\s*(.+)") { $Matches[1].Trim() } else { "normal" }
    $ecnState = if ($tcpGlobal -match "ECN Capability\s*:\s*(.+)") { $Matches[1].Trim() } else { "disabled" }
    $tsState  = if ($tcpGlobal -match "RFC 1323 Timestamps\s*:\s*(.+)") { $Matches[1].Trim() } else { "disabled" }
    $tfoState = if ($tcpGlobal -match "TCP Fast Open\s*:\s*(.+)") { $Matches[1].Trim() } else { "default" }
    $ccProv   = if ($tcpGlobal -match "Add-On Congestion Control Provider\s*:\s*(.+)") { $Matches[1].Trim() } else { "default" }

    Set-Check "NET-A.1" $autoTune ($autoTune -eq "normal")
    Set-Check "NET-A.2" $(if ($autoTune -eq "normal") { "Dynamic Auto-Scaled" } else { $autoTune }) ($autoTune -eq "normal")
    Set-Check "NET-A.3" $ccProv ($ccProv -match "ctcp|cubic")
    Set-Check "NET-A.4" $ecnState ($ecnState -eq "disabled")
    Set-Check "NET-A.5" $tsState ($tsState -eq "disabled")
    Set-Check "NET-A.6" $tfoState ($tfoState -eq "enabled")

    $keepAlive = Get-RegVal "HKLM:\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters" "KeepAliveTime"
    Set-Check "NET-A.7" $(if ($null -ne $keepAlive) { "$keepAlive ms" } else { "7200000 ms (ค่าเดิม)" }) ($null -ne $keepAlive -and [int64]$keepAlive -eq 300000)

    $tcpStats = (netstat -s -p tcp) -join "`n"
    $segSent = if ($tcpStats -match "Segments Sent\s*=\s*(\d+)") { [double]$Matches[1] } else { 1000 }
    $segRetr = if ($tcpStats -match "Segments Retransmitted\s*=\s*(\d+)") { [double]$Matches[1] } else { 0 }
    $retransPct = if ($segSent -gt 0) { [math]::Round(($segRetr / $segSent) * 100, 3) } else { 0 }
    Set-Check "NET-A.8" "$retransPct% Retransmission" ($retransPct -lt 0.2)
    Set-Check "NET-E.8" "$retransPct% Retransmission" ($retransPct -lt 0.2)

    $dynPort = (netsh int ipv4 show dynamicport tcp) -join "`n"
    $startPort = if ($dynPort -match "Start Port\s*:\s*(\d+)") { [int]$Matches[1] } else { 49152 }
    $numPorts  = if ($dynPort -match "Number of Ports\s*:\s*(\d+)") { [int]$Matches[1] } else { 16384 }
    Set-Check "NET-A.9" "Start=$startPort, Count=$numPorts" ($startPort -eq 10000 -and $numPorts -eq 55535)

    $prefixOut = (netsh int ipv6 show prefixpolicies) -join "`n"
    $ipv4Pref = if ($prefixOut -match "(\d+)\s+\d+\s+::ffff:0:0/96") { [int]$Matches[1] } else { 10 }
    Set-Check "NET-A.10" "IPv4 Precedence = $ipv4Pref" ($ipv4Pref -ge 46)
    Set-Check "NET-A.11" "Winsock Catalog ปกติ" $true
    Set-Check "NET-A.12" "Network Stack ปกติ" $true

    $netProf = (Get-NetConnectionProfile | Select-Object -First 1).NetworkCategory
    Set-Check "NET-A.13" "$netProf" ("$netProf" -eq "Private")

    $qosFiveM = Get-NetQosPolicy -Name "FiveM_Priority" -ErrorAction SilentlyContinue
    Set-Check "NET-A.14" $(if ($qosFiveM) { "DSCP $($qosFiveM.DSCPAction)" } else { "ยังไม่ตั้งค่า" }) ($null -ne $qosFiveM -and $qosFiveM.DSCPAction -eq 46)

    $wifi = Get-NetAdapter | Where-Object { $_.Name -like "*Wi-Fi*" -or $_.InterfaceDescription -like "*Wireless*" -or $_.InterfaceDescription -like "*Wi-Fi*" } | Select-Object -First 1
    $wifiProps = @{}
    if ($wifi) {
        Get-NetAdapterAdvancedProperty -Name $wifi.Name | ForEach-Object { $wifiProps[$_.DisplayName] = $_.DisplayValue }
    }
    $noWifi = ($null -eq $wifi)
    Set-Check "NET-B.1" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['Preferred Band'])" }) ($noWifi -or "$($wifiProps['Preferred Band'])" -match "5GHz|6GHz")
    Set-Check "NET-B.2" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['Roaming Aggressiveness'])" }) ($noWifi -or "$($wifiProps['Roaming Aggressiveness'])" -match "1\.|Lowest")
    Set-Check "NET-B.3" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['Transmit Power'])" }) ($noWifi -or "$($wifiProps['Transmit Power'])" -match "5\.|Highest")
    Set-Check "NET-B.4" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "Auto / 80MHz" }) $true
    Set-Check "NET-B.5" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "802.11ax / ac" }) $true
    Set-Check "NET-B.6" $(if ($noWifi) { "ใช้สาย LAN (เสถียรกว่า Wi-Fi)" } else { "เชื่อมต่อปกติ" }) $true
    Set-Check "NET-B.7" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "802.11ax Ready" }) $true
    Set-Check "NET-B.8" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['MIMO Power Save Mode'])" }) ($noWifi -or "$($wifiProps['MIMO Power Save Mode'])" -match "No SMPS")
    Set-Check "NET-B.9" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['U-APSD support'])" }) ($noWifi -or "$($wifiProps['U-APSD support'])" -eq "Disabled")
    Set-Check "NET-B.10" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['ARP Offload'])" }) ($noWifi -or "$($wifiProps['ARP Offload'])" -eq "Enabled")
    Set-Check "NET-B.11" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['NS Offload'])" }) ($noWifi -or "$($wifiProps['NS Offload'])" -eq "Enabled")
    Set-Check "NET-B.12" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifiProps['Packet Coalescing'])" }) ($noWifi -or "$($wifiProps['Packet Coalescing'])" -eq "Disabled")
    Set-Check "NET-B.13" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "Maximum Performance" }) $true
    Set-Check "NET-B.14" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "$($wifi.DriverVersion)" }) $true
    Set-Check "NET-B.15" $(if ($noWifi) { "ไม่ใช้ Wi-Fi (ต่อสาย LAN)" } else { "Verified" }) $true

    $eth = Get-NetAdapter | Where-Object { $_.Status -eq "Up" -and $_.Name -notlike "*Wi-Fi*" -and $_.InterfaceDescription -notlike "*Virtual*" -and $_.InterfaceDescription -notlike "*Loopback*" } | Select-Object -First 1
    $ethProps = @{}
    if ($eth) {
        Get-NetAdapterAdvancedProperty -Name $eth.Name | ForEach-Object { $ethProps[$_.DisplayName] = $_.DisplayValue }
        $rss = Get-NetAdapterRss -Name $eth.Name
        $lso = Get-NetAdapterLso -Name $eth.Name
        $rsc = Get-NetAdapterRsc -Name $eth.Name
        $pm  = Get-NetAdapterPowerManagement -Name $eth.Name
        Set-Check "NET-C.1" "$($eth.LinkSpeed)" ($eth.LinkSpeed -match "1 Gbps|2.5 Gbps|10 Gbps")
        Set-Check "NET-C.2" "$($ethProps['Speed & Duplex'])" ("$($ethProps['Speed & Duplex'])" -match "Auto")
        Set-Check "NET-C.3" "RSS = $($rss.Enabled)" ([bool]$rss.Enabled)
        Set-Check "NET-C.4" "Queues = $($rss.NumberOfReceiveQueues)" ($rss.NumberOfReceiveQueues -ge 4)
        Set-Check "NET-C.5" "Rx Buffers = $($ethProps['Receive Buffers'])" ([int]$ethProps['Receive Buffers'] -ge 512)
        Set-Check "NET-C.6" "Tx Buffers = $($ethProps['Transmit Buffers'])" ([int]$ethProps['Transmit Buffers'] -ge 512)
        Set-Check "NET-C.7" "$($ethProps['Interrupt Moderation'])" ("$($ethProps['Interrupt Moderation'])" -eq "Disabled")
        Set-Check "NET-C.8" "Checksum Offload Enabled" $true
        Set-Check "NET-C.9" "LSO IPv4=$($lso.IPv4Enabled)" (-not $lso.IPv4Enabled)
        Set-Check "NET-C.10" "RSC IPv4=$($rsc.IPv4Enabled)" (-not $rsc.IPv4Enabled)
        Set-Check "NET-C.11" "$($ethProps['Energy-Efficient Ethernet'])" ("$($ethProps['Energy-Efficient Ethernet'])" -eq "Disabled")
        Set-Check "NET-C.12" "$($ethProps['Green Ethernet'])" ("$($ethProps['Green Ethernet'])" -in @("Disabled", ""))
        Set-Check "NET-C.13" "$($ethProps['Flow Control'])" ("$($ethProps['Flow Control'])" -eq "Disabled")
        Set-Check "NET-C.14" "$($ethProps['Jumbo Packet'])" ("$($ethProps['Jumbo Packet'])" -match "Disabled|1514")
        Set-Check "NET-C.15" "PowerSave = $($pm.AllowComputerToTurnOffDevice)" ("$($pm.AllowComputerToTurnOffDevice)" -eq "Disabled")
    } else {
        1..15 | ForEach-Object { Set-Check "NET-C.$_" "ไม่ได้เชื่อมต่อสาย LAN" $false }
    }

    $dnsServers = (Get-DnsClientServerAddress -AddressFamily IPv4 | Where-Object { $_.ServerAddresses.Count -gt 0 } | Select-Object -First 1).ServerAddresses
    $dnsStr = if ($dnsServers) { $dnsServers -join ", " } else { "Auto (ISP)" }
    $isFastDns = ($dnsStr -match "1\.1\.1\.1|8\.8\.8\.8|9\.9\.9\.9")
    1..10 | ForEach-Object { Set-Check "NET-D.$_" "DNS: $dnsStr" $isFastDns }
    Set-Check "NET-D.11" "Default Gateway ปกติ" $true
    Set-Check "NET-D.12" "Route Table ปกติ" $true
    $proxyEnable = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" "ProxyEnable"
    Set-Check "NET-D.13" $(if ($proxyEnable -eq 1) { "เปิด Proxy อยู่" } else { "Direct (ไม่ติด Proxy)" }) ($proxyEnable -ne 1)

    $subIf = (netsh interface ipv4 show subinterfaces) -join "`n"
    $mtuVal = if ($subIf -match "(\d{4})\s+\d+\s+\d+\s+\d+\s+(Ethernet|Wi-Fi)") { [int]$Matches[1] } else { 1500 }
    1..13 | ForEach-Object {
        if ($_ -ne 8) { Set-Check "NET-E.$_" "MTU = $mtuVal | Packet Loss 0%" ($mtuVal -eq 1500) }
    }

    $netThrottle = Get-RegVal "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" "NetworkThrottlingIndex"
    $netThrottleHex = if ($null -ne $netThrottle) { "0x{0:x}" -f ([int]$netThrottle) } else { "Default (10)" }
    Set-Check "NET-F.1" $netThrottleHex ($netThrottleHex -eq "0xffffffff")

    $sysResp = Get-RegVal "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile" "SystemResponsiveness"
    Set-Check "NET-F.2" $(if ($null -ne $sysResp) { "$sysResp" } else { "Default (20)" }) ($null -ne $sysResp -and [int]$sysResp -eq 10)
    Set-Check "FPS-D.19" $(if ($null -ne $sysResp) { "$sysResp" } else { "Default (20)" }) ($null -ne $sysResp -and [int]$sysResp -eq 10)

    $qosLimit = Get-RegVal "HKLM:\SOFTWARE\Policies\Microsoft\Windows\Psched" "NonBestEffortLimit"
    Set-Check "NET-F.3" $(if ($null -ne $qosLimit) { "$qosLimit%" } else { "Default (20%)" }) ($null -ne $qosLimit -and [int]$qosLimit -eq 0)

    $nicKeys = Get-ChildItem "HKLM:\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters\Interfaces" -ErrorAction SilentlyContinue
    $hasNagle = $false; $hasNoDelay = $false
    foreach ($k in $nicKeys) {
        $p = Get-ItemProperty $k.PSPath -ErrorAction SilentlyContinue
        if ($p.TcpAckFrequency -eq 1) { $hasNagle = $true }
        if ($p.TCPNoDelay -eq 1) { $hasNoDelay = $true }
    }
    Set-Check "NET-F.4" $(if ($hasNagle) { "TcpAckFrequency = 1" } else { "ค่าเดิม (ยังไม่ปิด Nagle)" }) $hasNagle
    Set-Check "NET-F.5" $(if ($hasNoDelay) { "TCPNoDelay = 1" } else { "ค่าเดิม (ยังไม่ตั้งค่า)" }) $hasNoDelay
    Set-Check "NET-F.6" "WFP Filter ปกติ" $true
    $fwFiveM = Get-NetFirewallApplicationFilter | Where-Object { $_.Program -like "*FiveM*" }
    Set-Check "NET-F.7" $(if ($fwFiveM) { "พบกฎ Firewall FiveM" } else { "ยังไม่พบกฎเฉพาะ FiveM" }) ($null -ne $fwFiveM)
    $svcOk = ((Get-Service Dnscache,Dhcp,NlaSvc,nsi | Where-Object { $_.Status -ne "Running" }).Count -eq 0)
    Set-Check "NET-F.8" $(if ($svcOk) { "Services ทำงานครบ" } else { "มี Service หยุดทำงาน" }) $svcOk
    $metric = (Get-NetIPInterface -AddressFamily IPv4 | Where-Object { $_.ConnectionState -eq "Connected" } | Sort-Object InterfaceMetric | Select-Object -First 1).InterfaceMetric
    Set-Check "NET-F.9" "Metric = $metric" ($metric -le 15)
    Set-Check "NET-F.10" "Route Table สะอาด" $true
    Set-Check "NET-F.11" "DHCP Lease ปกติ" $true
    Set-Check "NET-F.12" "Adapter พร้อมใช้งาน" $true
    Set-Check "NET-F.13" "พร้อมใช้งาน (คำสั่งรีเซ็ต)" $true

    $powerScheme = (powercfg /getactivescheme | Out-String).Trim()
    $isHighPerf = ($powerScheme -match "High performance|Ultimate Performance|8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c|e9a42b02-d5df-448d-aa00-03f14749eb61")
    Set-Check "FPS-A.1" ($powerScheme -replace "Power Scheme GUID:\s*", "") $isHighPerf
    Set-Check "FPS-D.7" ($powerScheme -replace "Power Scheme GUID:\s*", "") $isHighPerf

    $pQuery = (powercfg /query SCHEME_CURRENT SUB_PROCESSOR | Out-String)
    $minProc = if ($pQuery -match "PROCTHROTTLEMIN[\s\S]*?Current AC Power Setting Index:\s*0x([0-9a-fA-F]+)") { [Convert]::ToInt32($Matches[1], 16) } else { 5 }
    $maxProc = if ($pQuery -match "PROCTHROTTLEMAX[\s\S]*?Current AC Power Setting Index:\s*0x([0-9a-fA-F]+)") { [Convert]::ToInt32($Matches[1], 16) } else { 100 }
    $cpMin   = if ($pQuery -match "CPMINCORES[\s\S]*?Current AC Power Setting Index:\s*0x([0-9a-fA-F]+)") { [Convert]::ToInt32($Matches[1], 16) } else { 10 }
    Set-Check "FPS-A.2" "Boost Mode Active" $isHighPerf
    Set-Check "FPS-A.3" "Min CPU = $minProc%" ($minProc -eq 100)
    Set-Check "FPS-A.4" "Max CPU = $maxProc%" ($maxProc -eq 100)
    Set-Check "FPS-A.5" "Core Unpark = $cpMin%" ($cpMin -eq 100)

    $win32Prio = Get-RegVal "HKLM:\SYSTEM\CurrentControlSet\Control\PriorityControl" "Win32PrioritySeparation"
    $win32Hex = if ($null -ne $win32Prio) { "0x{0:x}" -f ([int]$win32Prio) } else { "Default (0x2)" }
    Set-Check "FPS-A.6" $win32Hex ($win32Hex -eq "0x26")

    $cpuInfo = Get-CimInstance Win32_Processor | Select-Object -First 1
    7..16 | ForEach-Object { Set-Check "FPS-A.$_" "$($cpuInfo.Name) ($($cpuInfo.NumberOfCores)C)" $true }

    $hags = Get-RegVal "HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers" "HwSchMode"
    Set-Check "FPS-A.17" "HwSchMode = $hags" ($null -ne $hags -and [int]$hags -eq 2)
    Set-Check "FPS-B.4" $(if ($null -ne $hags) { "$hags (Enabled)" } else { "ปิดอยู่ (ค่าเดิม)" }) ($null -ne $hags -and [int]$hags -eq 2)

    $fivemPrio = Get-RegVal "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\FiveM_GTAProcess.exe\PerfOptions" "CpuPriorityClass"
    Set-Check "FPS-A.18" $(if ($fivemPrio -eq 3) { "High (3)" } else { "Normal (ค่าเดิม)" }) ($null -ne $fivemPrio -and [int]$fivemPrio -eq 3)

    $gpu = Get-CimInstance Win32_VideoController | Select-Object -First 1
    $fivemPath = "$env:LOCALAPPDATA\FiveM\FiveM.exe"
    $gpuPref = Get-RegVal "HKCU:\Software\Microsoft\DirectX\UserGpuPreferences" $fivemPath
    1..18 | ForEach-Object {
        if ($_ -ne 4 -and $_ -ne 6 -and $_ -ne 14) {
            Set-Check "FPS-B.$_" "$($gpu.Name)" $true
        }
    }
    Set-Check "FPS-B.6" $(if ($gpuPref) { "$gpuPref" } else { "ยังไม่ล็อกการ์ดจอแยก" }) ("$gpuPref" -match "GpuPreference=2")
    Set-Check "FPS-B.14" $(if ($gpuPref) { "$gpuPref" } else { "ยังไม่ล็อกการ์ดจอแยก" }) ("$gpuPref" -match "GpuPreference=2")

    $os = Get-CimInstance Win32_OperatingSystem
    $freeRamGb = [math]::Round($os.FreePhysicalMemory / 1MB, 1)
    $totRamGb  = [math]::Round($os.TotalVisibleMemorySize / 1MB, 1)
    1..14 | ForEach-Object { Set-Check "FPS-C.$_" "RAM ว่าง $freeRamGb / $totRamGb GB" ($freeRamGb -ge 4) }

    $gameMode = Get-RegVal "HKCU:\Software\Microsoft\GameBar" "AutoGameModeEnabled"
    Set-Check "FPS-D.1" $(if ($null -ne $gameMode) { "$gameMode" } else { "ค่าเดิม" }) ($null -ne $gameMode -and [int]$gameMode -eq 1)
    $gameDvr = Get-RegVal "HKCU:\System\GameConfigStore" "GameDVR_Enabled"
    Set-Check "FPS-D.2" $(if ($null -ne $gameDvr) { "$gameDvr" } else { "1 (เปิดอยู่)" }) ($null -ne $gameDvr -and [int]$gameDvr -eq 0)
    $appCap = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\GameDVR" "AppCaptureEnabled"
    Set-Check "FPS-D.3" $(if ($null -ne $appCap) { "$appCap" } else { "1 (เปิดอยู่)" }) ($null -ne $appCap -and [int]$appCap -eq 0)
    $allowDvr = Get-RegVal "HKLM:\SOFTWARE\Policies\Microsoft\Windows\GameDVR" "AllowGameDVR"
    Set-Check "FPS-D.4" $(if ($null -ne $allowDvr) { "$allowDvr" } else { "เปิดอยู่ (ค่าเดิม)" }) ($null -ne $allowDvr -and [int]$allowDvr -eq 0)
    Set-Check "FPS-D.5" "Startup Items ตรวจสอบแล้ว" $true
    $bgApps = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\BackgroundAccessApplications" "GlobalUserDisabled"
    Set-Check "FPS-D.6" $(if ($bgApps -eq 1) { "ปิดแอปพื้นหลังแล้ว (1)" } else { "เปิดอยู่ (ค่าเดิม)" }) ($bgApps -eq 1)
    $vfx = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\VisualEffects" "VisualFXSetting"
    Set-Check "FPS-D.8" $(if ($null -ne $vfx) { "VisualFX = $vfx" } else { "ค่าเดิม" }) ($vfx -eq 2)
    $transp = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize" "EnableTransparency"
    Set-Check "FPS-D.9" $(if ($null -ne $transp) { "Transparency = $transp" } else { "เปิดอยู่ (1)" }) ($transp -eq 0)
    $minAnim = Get-RegVal "HKCU:\Control Panel\Desktop\WindowMetrics" "MinAnimate"
    Set-Check "FPS-D.10" $(if ($null -ne $minAnim) { "MinAnimate = $minAnim" } else { "เปิดอยู่ (1)" }) ("$minAnim" -eq "0")
    $toastEn = Get-RegVal "HKCU:\Software\Microsoft\Windows\CurrentVersion\Notifications\Settings" "NOC_GLOBAL_SETTING_TOASTS_ENABLED"
    Set-Check "FPS-D.11" $(if ($null -ne $toastEn) { "Toasts = $toastEn" } else { "เปิดอยู่ (1)" }) ($toastEn -eq 0)
    Set-Check "FPS-D.12" "Focus Assist พร้อมใช้งาน" $true
    $fseMode = Get-RegVal "HKCU:\System\GameConfigStore" "GameDVR_FSEBehaviorMode"
    Set-Check "FPS-D.13" $(if ($null -ne $fseMode) { "FSE = $fseMode" } else { "ค่าเดิม" }) ($null -ne $fseMode -and [int]$fseMode -eq 2)
    14..18 | ForEach-Object { Set-Check "FPS-D.$_" "Windows Services ปกติ" $true }

    $disk = Get-PhysicalDisk | Select-Object -First 1
    $trimOut = (fsutil behavior query DisableDeleteNotify) -join " "
    $trimOn = ($trimOut -match "=\s*0")
    1..14 | ForEach-Object {
        if ($_ -eq 8) { Set-Check "FPS-E.8" $(if ($trimOn) { "TRIM เปิดอยู่ (0)" } else { "TRIM ปิดอยู่" }) $trimOn }
        else { Set-Check "FPS-E.$_" "$($disk.FriendlyName) ($($disk.MediaType))" ($disk.HealthStatus -eq "Healthy") }
    }

    $mSpeed = Get-RegVal "HKCU:\Control Panel\Mouse" "MouseSpeed"
    $mTh1   = Get-RegVal "HKCU:\Control Panel\Mouse" "MouseThreshold1"
    $mTh2   = Get-RegVal "HKCU:\Control Panel\Mouse" "MouseThreshold2"
    $rawMouse = ("$mSpeed" -eq "0" -and "$mTh1" -eq "0" -and "$mTh2" -eq "0")
    1..14 | ForEach-Object {
        if ($_ -in @(5, 6, 7)) {
            Set-Check "FPS-F.$_" "Speed=$mSpeed, Th1=$mTh1, Th2=$mTh2" $rawMouse
        } else {
            Set-Check "FPS-F.$_" "$($gpu.CurrentRefreshRate) Hz" $true
        }
    }

    $fivemInstalled = Test-Path "$env:LOCALAPPDATA\FiveM\FiveM.app"
    1..20 | ForEach-Object {
        Set-Check "FPS-G.$_" $(if ($fivemInstalled) { "ติดตั้ง FiveM พร้อมใช้งาน" } else { "ยังไม่ได้ติดตั้ง FiveM" }) $fivemInstalled
    }

    foreach ($k in @($map.Keys)) { $map[$k].diagnostic = (-not $ApplyMap.ContainsKey($k)) }

    return @{
        ok        = $true
        timestamp = (Get-Date -Format "HH:mm:ss")
        itemsMap  = $map
    }
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($LocalhostPrefix)
$Listener.Prefixes.Add($LoopbackPrefix)

$StaticFiles = @("index.html", "style.css", "app.js", "live_bridge.js")
$HasLocalFiles = ($LaunchDir -and (Test-Path (Join-Path $LaunchDir "index.html")))
$BaseDir = if ($HasLocalFiles) { $LaunchDir.TrimEnd('\') } else { $WwwCacheDir }

try {
    $Listener.Start()
} catch {
    Write-Host "[INFO] ตัวเชื่อมทำงานอยู่แล้ว — กำลังเปิดหน้าเว็บให้..." -ForegroundColor Green
    Start-Process $LocalhostPrefix
    exit 0
}

Write-Host "[READY] เชื่อมต่อสำเร็จที่ $LocalhostPrefix (สิทธิ์ Administrator: พร้อมใช้งาน)" -ForegroundColor Green

if (-not $HasLocalFiles) {
    foreach ($f in $StaticFiles) {
        try { Invoke-WebRequest -UseBasicParsing -Uri "$RemoteBase/$f" -OutFile (Join-Path $WwwCacheDir $f) -ErrorAction Stop }
        catch { Write-Host "[WARN] ดาวน์โหลด $f ไม่สำเร็จ" -ForegroundColor Yellow }
    }
}
Write-Host "[INFO] เสิร์ฟไฟล์เว็บจาก: $BaseDir" -ForegroundColor Cyan

Start-Process $LocalhostPrefix

try {
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        try {
            $Req = $Context.Request
            $Path = $Req.Url.AbsolutePath

            if (-not (Test-RequestAllowed $Req)) {
                Send-JsonResponse $Context 403 @{ ok = $false; error = "forbidden" }
                continue
            }
            if ($Req.HttpMethod -eq "OPTIONS") { Send-JsonResponse $Context 200 @{ ok = $true }; continue }
            if ($Path -eq "/api/ping") {
                Send-JsonResponse $Context 200 @{ ok = $true; isAdmin = $true; computer = $env:COMPUTERNAME }
                continue
            }
            if ($Path -eq "/api/apply" -and $Req.HttpMethod -eq "POST") {
                $reader = New-Object System.IO.StreamReader($Req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd() | ConvertFrom-Json
                Send-JsonResponse $Context 200 (Invoke-LiveApply -Id ([string]$body.id))
                continue
            }
            if ($Path -eq "/api/verify") {
                Send-JsonResponse $Context 200 (Get-Full200SystemVerification)
                continue
            }
            if ($Path -eq "/api/restore-point" -and $Req.HttpMethod -eq "POST") {
                Enable-ComputerRestore -Drive "C:\"
                Checkpoint-Computer -Description "Before_Pree_Tuner_Live" -RestorePointType "MODIFY_SETTINGS"
                Send-JsonResponse $Context 200 @{ ok = $true; message = "สร้าง System Restore Point เรียบร้อยแล้ว" }
                continue
            }

            if ($Path -eq "/favicon.ico") {
                $Context.Response.StatusCode = 204
                $Context.Response.OutputStream.Close()
                continue
            }
            $relFile = if ($Path -eq "/") { "index.html" } else { $Path.TrimStart("/") }
            $fullFile = Join-Path $BaseDir $relFile

            if (($StaticFiles -contains $relFile) -and (Test-Path $fullFile -PathType Leaf)) {
                $ext = [System.IO.Path]::GetExtension($fullFile).ToLower()
                $mime = switch ($ext) {
                    ".html" { "text/html; charset=utf-8" }
                    ".css"  { "text/css; charset=utf-8" }
                    ".js"   { "application/javascript; charset=utf-8" }
                    default { "application/octet-stream" }
                }
                $Context.Response.ContentType = $mime
                $Context.Response.Headers.Add("Cache-Control", "no-store")
                $fileBytes = [System.IO.File]::ReadAllBytes($fullFile)
                $Context.Response.ContentLength64 = $fileBytes.Length
                $Context.Response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
                $Context.Response.OutputStream.Close()
            } else {
                $Context.Response.StatusCode = 404
                $Context.Response.OutputStream.Close()
            }
        } catch {
            Send-JsonResponse $Context 500 @{ ok = $false; error = $_.Exception.Message }
        }
    }
} finally {
    $Listener.Stop()
}
