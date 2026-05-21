# TanitTalent - Automated Environment Setup Script (PowerShell)
# This script will automatically download and install all required tools

# Requires Administrator privileges
#Requires -RunAsAdministrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "TanitTalent - Automated Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This script will install:" -ForegroundColor Yellow
Write-Host "  - Chocolatey (Package Manager)" -ForegroundColor White
Write-Host "  - Node.js v18 LTS" -ForegroundColor White
Write-Host "  - MongoDB Community Edition" -ForegroundColor White
Write-Host "  - Git (optional)" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to continue or Ctrl+C to cancel..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Function to check if a command exists
function Test-CommandExists {
    param($command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# Function to check if running as administrator
function Test-Administrator {
    $currentUser = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = New-Object Security.Principal.WindowsPrincipal($currentUser)
    return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

# Check if running as administrator
if (-not (Test-Administrator)) {
    Write-Host ""
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host "Right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 1: Checking Existing Installations" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
$nodeInstalled = Test-CommandExists node
if ($nodeInstalled) {
    $nodeVersion = node --version
    Write-Host "[OK] Node.js is installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "[!] Node.js is NOT installed" -ForegroundColor Yellow
}

# Check npm
$npmInstalled = Test-CommandExists npm
if ($npmInstalled) {
    $npmVersion = npm --version
    Write-Host "[OK] npm is installed: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "[!] npm is NOT installed" -ForegroundColor Yellow
}

# Check MongoDB
$mongoInstalled = Test-CommandExists mongod
if ($mongoInstalled) {
    Write-Host "[OK] MongoDB is installed" -ForegroundColor Green
} else {
    Write-Host "[!] MongoDB is NOT installed" -ForegroundColor Yellow
}

# Check Git
$gitInstalled = Test-CommandExists git
if ($gitInstalled) {
    $gitVersion = git --version
    Write-Host "[OK] Git is installed: $gitVersion" -ForegroundColor Green
} else {
    Write-Host "[!] Git is NOT installed" -ForegroundColor Yellow
}

# Check Chocolatey
$chocoInstalled = Test-CommandExists choco
if ($chocoInstalled) {
    Write-Host "[OK] Chocolatey is installed" -ForegroundColor Green
} else {
    Write-Host "[!] Chocolatey is NOT installed" -ForegroundColor Yellow
}

Write-Host ""

# If everything is installed, skip to project setup
if ($nodeInstalled -and $npmInstalled -and $mongoInstalled) {
    Write-Host "All required tools are already installed!" -ForegroundColor Green
    Write-Host ""
    goto ProjectSetup
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 2: Installing Missing Tools" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Install Chocolatey if not installed
if (-not $chocoInstalled) {
    Write-Host "Installing Chocolatey package manager..." -ForegroundColor Yellow
    Set-ExecutionPolicy Bypass -Scope Process -Force
    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
    try {
        Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
        Write-Host "[OK] Chocolatey installed successfully" -ForegroundColor Green
        # Refresh environment variables
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    } catch {
        Write-Host "[ERROR] Failed to install Chocolatey: $_" -ForegroundColor Red
        Write-Host "Please install Chocolatey manually from: https://chocolatey.org/install" -ForegroundColor Yellow
        pause
        exit 1
    }
    Write-Host ""
}

# Install Node.js if not installed
if (-not $nodeInstalled) {
    Write-Host "Installing Node.js v18 LTS..." -ForegroundColor Yellow
    try {
        choco install nodejs-lts -y
        Write-Host "[OK] Node.js installed successfully" -ForegroundColor Green
        # Refresh environment variables
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    } catch {
        Write-Host "[ERROR] Failed to install Node.js: $_" -ForegroundColor Red
        Write-Host "Please install Node.js manually from: https://nodejs.org" -ForegroundColor Yellow
        pause
        exit 1
    }
    Write-Host ""
}

# Install MongoDB if not installed
if (-not $mongoInstalled) {
    Write-Host "Installing MongoDB Community Edition..." -ForegroundColor Yellow
    try {
        choco install mongodb -y
        Write-Host "[OK] MongoDB installed successfully" -ForegroundColor Green
        # Refresh environment variables
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    } catch {
        Write-Host "[ERROR] Failed to install MongoDB: $_" -ForegroundColor Red
        Write-Host "Please install MongoDB manually from: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
        pause
        exit 1
    }
    Write-Host ""
}

# Install Git if not installed (optional)
if (-not $gitInstalled) {
    Write-Host "Do you want to install Git? (Y/N): " -ForegroundColor Yellow -NoNewline
    $installGit = Read-Host
    if ($installGit -eq "Y" -or $installGit -eq "y") {
        Write-Host "Installing Git..." -ForegroundColor Yellow
        try {
            choco install git -y
            Write-Host "[OK] Git installed successfully" -ForegroundColor Green
            # Refresh environment variables
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
        } catch {
            Write-Host "[WARNING] Failed to install Git: $_" -ForegroundColor Yellow
            Write-Host "Git is optional. You can install it later from: https://git-scm.com" -ForegroundColor Yellow
        }
        Write-Host ""
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 3: Installing Project Dependencies" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "backend\package.json")) {
    Write-Host "ERROR: backend\package.json not found!" -ForegroundColor Red
    Write-Host "Please run this script from the tanittalent directory." -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

if (-not (Test-Path "frontend\package.json")) {
    Write-Host "ERROR: frontend\package.json not found!" -ForegroundColor Red
    Write-Host "Please run this script from the tanittalent directory." -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

# Install backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
Push-Location backend
try {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Backend dependencies installed" -ForegroundColor Green
    } else {
        throw "npm install failed"
    }
} catch {
    Write-Host "[ERROR] Failed to install backend dependencies: $_" -ForegroundColor Red
    Pop-Location
    pause
    exit 1
}
Pop-Location
Write-Host ""

# Install frontend dependencies
Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
Push-Location frontend
try {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Frontend dependencies installed" -ForegroundColor Green
    } else {
        throw "npm install failed"
    }
} catch {
    Write-Host "[ERROR] Failed to install frontend dependencies: $_" -ForegroundColor Red
    Pop-Location
    pause
    exit 1
}
Pop-Location
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 4: Starting MongoDB Service" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB service exists
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($mongoService) {
    if ($mongoService.Status -eq "Running") {
        Write-Host "[OK] MongoDB service is running" -ForegroundColor Green
    } else {
        Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
        try {
            Start-Service MongoDB
            Write-Host "[OK] MongoDB service started" -ForegroundColor Green
        } catch {
            Write-Host "[WARNING] Could not start MongoDB service: $_" -ForegroundColor Yellow
            Write-Host "You may need to start it manually: net start MongoDB" -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "[!] MongoDB service not found" -ForegroundColor Yellow
    Write-Host "MongoDB might not be installed as a service." -ForegroundColor Yellow
    Write-Host "You can start it manually by running: mongod" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 5: Creating Admin User" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Do you want to create an admin user? (Y/N): " -ForegroundColor Yellow -NoNewline
$createAdmin = Read-Host
if ($createAdmin -eq "Y" -or $createAdmin -eq "y") {
    Push-Location backend
    Write-Host "Running seed script..." -ForegroundColor Yellow
    npm run seed
    Pop-Location
    Write-Host ""
    Write-Host "Admin user created:" -ForegroundColor Green
    Write-Host "  Email: admin@tanittalent.com" -ForegroundColor White
    Write-Host "  Password: admin123" -ForegroundColor White
    Write-Host ""
    Write-Host "IMPORTANT: Change this password after first login!" -ForegroundColor Yellow
} else {
    Write-Host "Skipping admin user creation." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "All dependencies have been installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Start Backend (Terminal 1):" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start Frontend (Terminal 2):" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Open your browser:" -ForegroundColor White
Write-Host "   http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Or use the quick start scripts:" -ForegroundColor Yellow
Write-Host "   - start-backend.bat" -ForegroundColor Gray
Write-Host "   - start-frontend.bat" -ForegroundColor Gray
Write-Host ""
Write-Host "For more information, see:" -ForegroundColor Yellow
Write-Host "   - GETTING_STARTED.md" -ForegroundColor Gray
Write-Host "   - SETUP.md" -ForegroundColor Gray
Write-Host "   - README.md" -ForegroundColor Gray
Write-Host ""
pause
