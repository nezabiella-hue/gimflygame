@echo off
setlocal
title Codelamp Platformer Launcher
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo Node.js is required to preview this game.
    echo Install Node.js, then double-click this file again.
    echo.
    pause
    exit /b 1
)

set "GAME_URL=http://127.0.0.1:8000/"

rem Reuse the preview server when it is already running.
curl.exe --silent --head --fail --max-time 1 "%GAME_URL%" >nul 2>&1
if not errorlevel 1 goto server_ready

start "Codelamp Platformer Preview Server" /min cmd.exe /k node "%~dp0scripts\local-preview-server.mjs" 8000

rem Wait up to five seconds for the local server to become available.
for /l %%I in (1,1,20) do (
    curl.exe --silent --head --fail --max-time 1 "%GAME_URL%" >nul 2>&1
    if not errorlevel 1 goto server_ready
    powershell -NoProfile -Command "Start-Sleep -Milliseconds 250"
)

echo.
echo The preview server could not start on port 8000.
echo Check the minimized server window for details.
echo.
pause
exit /b 1

:server_ready

rem Internal verification can suppress browser launch without changing normal use.
if /i not "%CODELAMP_SKIP_BROWSER%"=="1" start "" "%GAME_URL%"
endlocal
exit /b 0
