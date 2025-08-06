@echo off
echo ========================================
echo Systeme.io Shopping Cart Installer
echo ========================================
echo.

echo Checking for Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed.
    echo Please download and install Node.js from https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo Node.js found! Installing dependencies...
npm install

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo To start the development server:
echo   npm start
echo.
echo Then open: http://localhost:3000
echo.
echo For Systeme.io integration:
echo   1. Upload files to web hosting
echo   2. Follow SYSTEME.IO-INTEGRATION-TUTORIAL.md
echo.
pause 