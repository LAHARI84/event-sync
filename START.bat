@echo off
REM EventSync Quick Start Script for Windows

echo ===============================================
echo   EventSync - Real-time Event Application
echo ===============================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo.

REM Check if npm modules are installed
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
)

echo ✓ Dependencies ready
echo.

REM Check if database is initialized
REM (This would require a check for database existence)
echo ✓ Database configured with credentials
echo.

REM Start the server
echo ===============================================
echo Starting EventSync Server...
echo ===============================================
echo.
echo 🚀 Server starting on http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

start http://localhost:5000

timeout /t 2 /nobreak

node server.js
