@echo off
echo ========================================
echo TanitTalent - Environment Setup Script
echo ========================================
echo.
echo This script will install all required tools:
echo - Node.js (v18 LTS)
echo - MongoDB Community Edition
echo - Git (if not installed)
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause >nul

echo.
echo ========================================
echo Step 1: Checking existing installations
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Node.js is already installed
    node --version
) else (
    echo [!] Node.js is NOT installed
    set INSTALL_NODE=1
)

echo.

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] npm is already installed
    npm --version
) else (
    echo [!] npm is NOT installed
    set INSTALL_NODE=1
)

echo.

REM Check if MongoDB is installed
where mongod >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] MongoDB is already installed
    mongod --version
) else (
    echo [!] MongoDB is NOT installed
    set INSTALL_MONGO=1
)

echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Git is already installed
    git --version
) else (
    echo [!] Git is NOT installed
    set INSTALL_GIT=1
)

echo.
echo ========================================
echo Installation Summary
echo ========================================
echo.

if defined INSTALL_NODE (
    echo [REQUIRED] Node.js needs to be installed
) else (
    echo [SKIP] Node.js is already installed
)

if defined INSTALL_MONGO (
    echo [REQUIRED] MongoDB needs to be installed
) else (
    echo [SKIP] MongoDB is already installed
)

if defined INSTALL_GIT (
    echo [OPTIONAL] Git needs to be installed
) else (
    echo [SKIP] Git is already installed
)

echo.

REM If everything is installed, skip to project setup
if not defined INSTALL_NODE if not defined INSTALL_MONGO if not defined INSTALL_GIT (
    echo All required tools are already installed!
    echo.
    goto PROJECT_SETUP
)

echo.
echo ========================================
echo Installation Instructions
echo ========================================
echo.
echo This script will now open download pages for missing tools.
echo Please download and install each tool, then run this script again.
echo.
echo Press any key to open download pages...
pause >nul

if defined INSTALL_NODE (
    echo.
    echo Opening Node.js download page...
    start https://nodejs.org/en/download/
    echo.
    echo IMPORTANT: Download and install Node.js v18 LTS or higher
    echo After installation, restart this script.
    echo.
    timeout /t 3 >nul
)

if defined INSTALL_MONGO (
    echo.
    echo Opening MongoDB download page...
    start https://www.mongodb.com/try/download/community
    echo.
    echo IMPORTANT: Download and install MongoDB Community Edition
    echo Choose "Complete" installation and install as a service.
    echo After installation, restart this script.
    echo.
    timeout /t 3 >nul
)

if defined INSTALL_GIT (
    echo.
    echo Opening Git download page...
    start https://git-scm.com/download/win
    echo.
    echo OPTIONAL: Git is useful for version control
    echo After installation, restart this script.
    echo.
    timeout /t 3 >nul
)

echo.
echo ========================================
echo Please install the required tools and run this script again.
echo ========================================
echo.
pause
exit /b 0

:PROJECT_SETUP
echo.
echo ========================================
echo Step 2: Installing Project Dependencies
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "backend\package.json" (
    echo ERROR: backend\package.json not found!
    echo Please run this script from the tanittalent directory.
    echo.
    pause
    exit /b 1
)

if not exist "frontend\package.json" (
    echo ERROR: frontend\package.json not found!
    echo Please run this script from the tanittalent directory.
    echo.
    pause
    exit /b 1
)

echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install backend dependencies!
    echo.
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install frontend dependencies!
    echo.
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo Step 3: Checking MongoDB Service
echo ========================================
echo.

REM Check if MongoDB service is running
sc query MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] MongoDB service is installed
    sc query MongoDB | find "RUNNING" >nul
    if %errorlevel% equ 0 (
        echo [OK] MongoDB is running
    ) else (
        echo [!] MongoDB is not running. Starting service...
        net start MongoDB
        if %errorlevel% equ 0 (
            echo [OK] MongoDB started successfully
        ) else (
            echo [!] Could not start MongoDB automatically
            echo Please start MongoDB manually or run: net start MongoDB
        )
    )
) else (
    echo [!] MongoDB service not found
    echo MongoDB might not be installed as a service.
    echo You can start it manually by running: mongod
)

echo.
echo ========================================
echo Step 4: Creating Admin User
echo ========================================
echo.

echo Do you want to create an admin user? (Y/N)
set /p CREATE_ADMIN=
if /i "%CREATE_ADMIN%"=="Y" (
    cd backend
    echo Running seed script...
    call npm run seed
    cd ..
    echo.
    echo Admin user created:
    echo Email: admin@tanittalent.com
    echo Password: admin123
    echo.
    echo IMPORTANT: Change this password after first login!
) else (
    echo Skipping admin user creation.
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo All dependencies have been installed successfully!
echo.
echo To start the application:
echo.
echo 1. Start Backend (Terminal 1):
echo    cd backend
echo    npm start
echo.
echo 2. Start Frontend (Terminal 2):
echo    cd frontend
echo    npm run dev
echo.
echo 3. Open your browser:
echo    http://localhost:5173
echo.
echo Or use the quick start scripts:
echo    - start-backend.bat
echo    - start-frontend.bat
echo.
echo For more information, see:
echo    - GETTING_STARTED.md
echo    - SETUP.md
echo    - README.md
echo.
pause
