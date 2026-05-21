# TanitTalent - Installation Scripts Documentation

## 📦 Available Installation Scripts

We provide multiple installation methods to suit different needs and preferences.

---

## 🚀 Installation Scripts Overview

### 1. **INSTALL.bat** (Recommended)
**One-click automated installer**

**What it does:**
- Launches PowerShell installer with admin privileges
- Installs all required tools automatically
- Sets up the entire project

**How to use:**
```bash
# Simply double-click:
INSTALL.bat
```

**Requirements:**
- Windows 10/11
- Administrator privileges
- Internet connection

---

### 2. **setup-environment.ps1**
**PowerShell automated installer**

**What it does:**
- Checks for existing installations
- Installs Chocolatey (package manager)
- Installs Node.js v18 LTS
- Installs MongoDB Community Edition
- Installs Git (optional)
- Installs project dependencies
- Starts MongoDB service
- Creates admin user

**How to use:**
```powershell
# Right-click and select "Run with PowerShell"
# Or from PowerShell (as Administrator):
.\setup-environment.ps1
```

**Features:**
- ✅ Fully automated
- ✅ Checks existing installations
- ✅ Installs missing tools
- ✅ Configures services
- ✅ Color-coded output
- ✅ Error handling

---

### 3. **setup-environment.bat**
**Interactive batch installer**

**What it does:**
- Checks for existing installations
- Opens download pages for missing tools
- Guides you through manual installation
- Installs project dependencies
- Starts MongoDB service
- Creates admin user

**How to use:**
```bash
# Double-click or run from command prompt:
setup-environment.bat
```

**Features:**
- ✅ Interactive guidance
- ✅ Manual control
- ✅ Opens download pages
- ✅ Step-by-step process

---

### 4. **install-all.bat**
**Project dependencies installer**

**What it does:**
- Installs backend dependencies
- Installs frontend dependencies

**How to use:**
```bash
# Double-click or run:
install-all.bat
```

**Note:** Requires Node.js and npm to be already installed.

---

### 5. **start-backend.bat**
**Backend server launcher**

**What it does:**
- Starts the Express backend server

**How to use:**
```bash
# Double-click or run:
start-backend.bat
```

---

### 6. **start-frontend.bat**
**Frontend development server launcher**

**What it does:**
- Starts the Vite development server

**How to use:**
```bash
# Double-click or run:
start-frontend.bat
```

---

## 🎯 Which Script Should I Use?

### For First-Time Setup

**Recommended:** `INSTALL.bat`
- Easiest option
- Fully automated
- Installs everything

**Alternative:** `setup-environment.ps1`
- More control
- See detailed progress
- Better error messages

### For Existing Installations

**Use:** `install-all.bat`
- Only installs project dependencies
- Faster if tools already installed

### For Daily Development

**Use:**
- `start-backend.bat` (Terminal 1)
- `start-frontend.bat` (Terminal 2)

---

## 📋 Installation Flow

### Automated Installation (INSTALL.bat)

```
INSTALL.bat
    ↓
Launches PowerShell with Admin
    ↓
setup-environment.ps1
    ↓
Checks existing installations
    ↓
Installs Chocolatey
    ↓
Installs Node.js
    ↓
Installs MongoDB
    ↓
Installs Git (optional)
    ↓
Installs backend dependencies
    ↓
Installs frontend dependencies
    ↓
Starts MongoDB service
    ↓
Creates admin user
    ↓
Setup Complete!
```

### Manual Installation (setup-environment.bat)

```
setup-environment.bat
    ↓
Checks existing installations
    ↓
Opens download pages for missing tools
    ↓
User installs tools manually
    ↓
User runs script again
    ↓
Installs project dependencies
    ↓
Starts MongoDB service
    ↓
Creates admin user
    ↓
Setup Complete!
```

---

## 🔧 Script Features

### Error Handling
All scripts include:
- ✅ Existence checks
- ✅ Error messages
- ✅ Fallback options
- ✅ User guidance

### User Feedback
- Color-coded messages (PowerShell)
- Progress indicators
- Success/failure notifications
- Next steps guidance

### Safety Features
- Admin privilege checks
- Confirmation prompts
- Rollback on errors
- Non-destructive operations

---

## 🛠️ Customization

### Modifying Installation

To customize what gets installed, edit `setup-environment.ps1`:

```powershell
# Skip Git installation
# Comment out or remove the Git installation section

# Change Node.js version
choco install nodejs-lts -y
# Change to:
choco install nodejs --version=18.0.0 -y

# Use different MongoDB version
choco install mongodb -y
# Change to:
choco install mongodb --version=7.0.0 -y
```

### Adding Custom Steps

Add custom steps to `setup-environment.ps1`:

```powershell
# After MongoDB installation, add:
Write-Host "Installing additional tools..." -ForegroundColor Yellow
choco install vscode -y
choco install postman -y
```

---

## 📊 Installation Verification

After running any installation script, verify:

```bash
# Check Node.js
node --version
# Expected: v18.x.x or higher

# Check npm
npm --version
# Expected: 9.x.x or higher

# Check MongoDB
mongod --version
# Expected: MongoDB version info

# Check MongoDB service
sc query MongoDB
# Expected: SERVICE_NAME: MongoDB, STATE: RUNNING

# Check project dependencies
dir backend\node_modules
dir frontend\node_modules
# Expected: Folders exist with packages
```

---

## 🐛 Troubleshooting Scripts

### Script won't run

**PowerShell execution policy:**
```powershell
# Check current policy
Get-ExecutionPolicy

# Set policy (as Administrator)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Admin privileges required

**Run as Administrator:**
1. Right-click on script
2. Select "Run as Administrator"
3. Click "Yes" on UAC prompt

### Chocolatey installation fails

**Manual Chocolatey install:**
```powershell
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

### MongoDB service won't start

**Manual MongoDB service setup:**
```bash
# Install as service
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --install

# Start service
net start MongoDB
```

---

## 📝 Script Logs

### PowerShell Script Output

The PowerShell script provides detailed output:
- **Green:** Success messages
- **Yellow:** Warnings and prompts
- **Red:** Error messages
- **Cyan:** Section headers
- **White:** Information

### Batch Script Output

The batch script provides:
- `[OK]` - Success
- `[!]` - Warning
- `ERROR:` - Error
- Progress messages

---

## 🔄 Updating Scripts

To update the installation scripts:

1. **Edit the script file**
2. **Test in a clean environment**
3. **Update documentation**
4. **Commit changes**

---

## 📚 Related Documentation

- **[INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)** - Complete installation guide
- **[QUICK_START.md](QUICK_START.md)** - Quick reference
- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Tutorial
- **[SETUP.md](SETUP.md)** - Detailed setup
- **[DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** - Development guide

---

## ✅ Script Checklist

Before running scripts, ensure:
- [ ] Windows 10/11 (64-bit)
- [ ] Administrator access
- [ ] Internet connection
- [ ] At least 2GB free disk space
- [ ] Antivirus won't block downloads

After running scripts, verify:
- [ ] Node.js installed
- [ ] MongoDB installed and running
- [ ] Project dependencies installed
- [ ] Admin user created
- [ ] Can access http://localhost:5173

---

## 🎉 Success!

If all scripts run successfully, you should have:
- ✅ All tools installed
- ✅ All dependencies installed
- ✅ MongoDB running
- ✅ Admin user created
- ✅ Ready to start development

**Next steps:**
1. Run `start-backend.bat`
2. Run `start-frontend.bat`
3. Open http://localhost:5173
4. Start building!

---

**For any issues, see [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) troubleshooting section.**
