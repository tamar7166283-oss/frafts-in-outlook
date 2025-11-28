@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════════╗
echo ║   Outlook Draft Creator - Starting...     ║
echo ╚════════════════════════════════════════════╝
echo.

echo [1/2] Starting Backend Server...
start "Outlook Backend" cmd /k "cd /d "%~dp0backend" && npm start"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend...
start "Outlook Frontend" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo ╔════════════════════════════════════════════╗
echo ║   Both services are starting...            ║
echo ║   The browser will open automatically      ║
echo ║   Close this window when done              ║
echo ╚════════════════════════════════════════════╝
echo.

pause