# PowerShell Script to Start Local Development Server
# Custom Sneaker School Shopping Cart

Write-Host "🚀 Starting Custom Sneaker School Shopping Cart..." -ForegroundColor Green

# Check if Python is installed
try {
    $pythonVersion = python --version
    Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python not found. Please install Python first." -ForegroundColor Red
    Write-Host "Download from: https://www.python.org/downloads/" -ForegroundColor Yellow
    exit 1
}

# Navigate to the project directory
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir

Write-Host "📁 Project directory: $projectDir" -ForegroundColor Cyan

# Check if index.html exists
if (Test-Path "index.html") {
    Write-Host "✅ Found index.html" -ForegroundColor Green
} else {
    Write-Host "❌ index.html not found in current directory" -ForegroundColor Red
    exit 1
}

# Start the HTTP server
Write-Host "🌐 Starting HTTP server on port 8000..." -ForegroundColor Yellow
Write-Host "📱 Open your browser and go to: http://localhost:8000" -ForegroundColor Cyan
Write-Host "⏹️  Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

try {
    python -m http.server 8000
} catch {
    Write-Host "❌ Failed to start server. Error: $_" -ForegroundColor Red
    Write-Host "💡 Try running: python -m http.server 8000" -ForegroundColor Yellow
} 