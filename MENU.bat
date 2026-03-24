@echo off
REM EventSync - Windows Menu Script
REM This script provides an easy menu for common operations

:menu
cls
echo =========================================
echo   EventSync - Application Control Panel
echo =========================================
echo.
echo 1. Start Server (http://localhost:5000)
echo 2. Stop Server
echo 3. Check Server Status
echo 4. Reinitialize Database
echo 5. Install Dependencies
echo 6. View Server Logs
echo 7. Open in Browser
echo 8. Exit
echo.
set /p choice="Select option (1-8): "

if "%choice%"=="1" goto start_server
if "%choice%"=="2" goto stop_server
if "%choice%"=="3" goto check_status
if "%choice%"=="4" goto init_db
if "%choice%"=="5" goto install_deps
if "%choice%"=="6" goto view_logs
if "%choice%"=="7" goto open_browser
if "%choice%"=="8" goto exit

echo Invalid choice. Please try again.
timeout /t 2
goto menu

:start_server
cls
echo Starting EventSync Server...
echo.
node server.js
if errorlevel 1 (
    echo.
    echo ERROR: Failed to start server
    echo Check if port 5000 is already in use
    pause
)
goto menu

:stop_server
cls
echo Stopping EventSync Server...
taskkill /IM node.exe /F
echo Server stopped.
timeout /t 2
goto menu

:check_status
cls
echo Checking server status...
echo.
tasklist /FI "IMAGENAME eq node.exe" /V
if errorlevel 1 (
    echo Server is not running
) else (
    echo Server is running
)
echo.
pause
goto menu

:init_db
cls
echo Reinitializing Database...
echo.
node init-db.js
if errorlevel 1 (
    echo.
    echo ERROR: Database initialization failed
    echo Check MySQL connection and credentials
)
pause
goto menu

:install_deps
cls
echo Installing Dependencies...
echo.
call npm install
if errorlevel 1 (
    echo.
    echo ERROR: Installation failed
)
pause
goto menu

:view_logs
cls
echo Starting server with logs visible...
echo Press Ctrl+C to stop
echo.
node server.js

:open_browser
start http://localhost:5000
timeout /t 2
goto menu

:exit
echo Exiting...
timeout /t 1
exit /b 0
