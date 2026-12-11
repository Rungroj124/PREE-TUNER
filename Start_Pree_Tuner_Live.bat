@echo off
chcp 65001 >nul
title Pree Tuner - Live Windows Bridge Launcher
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [Pree Tuner] กำลังขอสิทธิ์ Administrator เพื่อเชื่อมต่อระบบ...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)
echo ============================================================================
echo  Pree Tuner Live Bridge - ระบบตรวจสอบและปรับแต่งค่าจริงใน Windows (200 รายการ)
echo  กรุณาเปิดหน้าต่างนี้ค้างไว้ระหว่างใช้งานหน้าเว็บ
echo ============================================================================
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Console]::InputEncoding = [System.Text.Encoding]::UTF8; [Console]::OutputEncoding = [System.Text.Encoding]::UTF8; $OutputEncoding = [System.Text.Encoding]::UTF8; $dir = Join-Path $env:LOCALAPPDATA 'PreeTuner'; if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }; $localPs1 = Join-Path '%~dp0' 'Pree_Tuner_Bridge.ps1'; if (-not (Test-Path $localPs1)) { $localPs1 = Join-Path $dir 'Pree_Tuner_Bridge.ps1'; [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://rungroj124.github.io/Pree-TUNER/Pree_Tuner_Bridge.ps1' -OutFile $localPs1 -UseBasicParsing }; & $localPs1 -LaunchDir '%~dp0'"
pause
