@echo off
echo ========================================
echo TanitTalent - One-Click Installer
echo ========================================
echo.
echo This will install all required tools automatically.
echo.
echo The script needs Administrator privileges to install software.
echo You will be prompted for permission.
echo.
echo Press any key to continue...
pause >nul

echo.
echo Launching automated installer...
echo.

REM Run PowerShell script as administrator
powershell -Command "Start-Process powershell -ArgumentList '-NoProfile -ExecutionPolicy Bypass -File \"%~dp0setup-environment.ps1\"' -Verb RunAs"

echo.
echo If the installer window doesn't appear, you may need to:
echo 1. Right-click on setup-environment.ps1
echo 2. Select "Run with PowerShell"
echo 3. Allow administrator access when prompted
echo.
pause
