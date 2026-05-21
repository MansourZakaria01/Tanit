# TanitTalent - Complete Installation Guide

## 🚀 Quick Install (Recommended)

### Option 1: Automated Installation (Windows)

**Double-click:** `INSTALL.bat`

This will:
- ✅ Check for existing installations
- ✅ Install Chocolatey (package manager)
- ✅ Install Node.js v18 LTS
- ✅ Install MongoDB Community Edition
- ✅ Install Git (optional)
- ✅ Install all project dependencies
- ✅ Start MongoDB service
- ✅ Create admin user

**Requirements:**
- Windows 10/11
- Administrator privileges
- Internet connection

---

## 📋 Manual Installation

If the automated installer doesn't work, follow these steps:

### Step 1: Install Node.js

1. **Download Node.js v18 LTS:**
   - Visit: https://nodejs.org/
   - Download the "LTS" version (v18.x.x or higher)
   - Run the installer
   - Accept all defaults
   - Restart your computer

2. **Verify Installation:**
   ```bash
   node --version
   # Should show: v18.x.x or higher
   
   npm --version
   # Should show: 9.x.x or higher
   ```

### Step 2: Install MongoDB

1. **Download MongoDB Community Edition:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows
   - Download the MSI installer
   - Run the installer

2. **Installation Options:**
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - Accept all other defaults

3. **Verify Installation:**
   ```bash
   mongod --version
   # Should show MongoDB version
   ```

4. **Start MongoDB Service:**
   ```bash
   net start MongoDB
   ```

### Step 3: Install Git (Optional)

1. **Download Git:**
   - Visit: https://git-scm.com/download/win
   - Download the installer
   - Run the installer
   - Accept all defaults

2. **Verify Installation:**
   ```bash
   git --version
   # Should show: git version 2.x.x
   ```

### Step 4: Install Project Dependencies

1. **Open Command Prompt or PowerShell**

2. **Navigate to project directory:**
   ```bash
   cd path\to\tanittalent
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

### Step 5: Create Admin User

```bash
cd backend
npm run seed
cd ..
```

**Admin Credentials:**
- Email: `admin@tanittalent.com`
- Password: `admin123`

⚠️ **Change this password after first login!**

---

## 🎯 Alternative Installation Methods

### Using Chocolatey (Package Manager)

If you have Chocolatey installed:

```powershell
# Install Chocolatey first (if not installed)
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install all tools
choco install nodejs-lts mongodb git -y

# Refresh environment
refreshenv
```

### Using Winget (Windows Package Manager)

If you have Windows 11 or Windows 10 with winget:

```powershell
# Install Node.js
winget install OpenJS.NodeJS.LTS

# Install MongoDB
winget install MongoDB.Server

# Install Git
winget install Git.Git
```

---

## 🔧 Troubleshooting

### Issue: "node is not recognized"

**Solution:**
1. Restart your computer
2. Or add Node.js to PATH manually:
   - Search "Environment Variables" in Windows
   - Edit "Path" variable
   - Add: `C:\Program Files\nodejs\`

### Issue: "mongod is not recognized"

**Solution:**
1. Check if MongoDB is installed:
   - Look for: `C:\Program Files\MongoDB\Server\7.0\bin\`
2. Add to PATH:
   - Add the bin folder to your PATH environment variable
3. Or start MongoDB manually:
   ```bash
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
   ```

### Issue: "MongoDB service won't start"

**Solution:**
1. Check if service exists:
   ```bash
   sc query MongoDB
   ```

2. Start service manually:
   ```bash
   net start MongoDB
   ```

3. If service doesn't exist, install MongoDB as service:
   ```bash
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --install
   ```

### Issue: "npm install fails"

**Solution:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete node_modules and try again:
   ```bash
   rmdir /s /q node_modules
   npm install
   ```

3. Try with administrator privileges:
   - Right-click Command Prompt
   - "Run as Administrator"
   - Run npm install again

### Issue: "Port 5000 already in use"

**Solution:**
1. Find process using port 5000:
   ```bash
   netstat -ano | findstr :5000
   ```

2. Kill the process:
   ```bash
   taskkill /PID <PID> /F
   ```

3. Or change port in `backend/.env`:
   ```
   PORT=5001
   ```

### Issue: "Port 5173 already in use"

**Solution:**
1. Kill the process using port 5173
2. Or change port in `frontend/vite.config.js`:
   ```javascript
   server: {
     port: 5174
   }
   ```

---

## 📦 System Requirements

### Minimum Requirements
- **OS:** Windows 10 (64-bit) or higher
- **RAM:** 4 GB
- **Disk Space:** 2 GB free space
- **Internet:** Required for installation

### Recommended Requirements
- **OS:** Windows 11 (64-bit)
- **RAM:** 8 GB or more
- **Disk Space:** 5 GB free space
- **Internet:** Broadband connection

---

## 🔍 Verification Checklist

After installation, verify everything works:

- [ ] Node.js installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] MongoDB installed: `mongod --version`
- [ ] MongoDB service running: `sc query MongoDB`
- [ ] Backend dependencies installed: `backend/node_modules` exists
- [ ] Frontend dependencies installed: `frontend/node_modules` exists
- [ ] Admin user created: Check with `npm run seed` in backend

---

## 🚀 Starting the Application

### Method 1: Using Scripts (Easiest)

**Terminal 1 - Backend:**
```bash
start-backend.bat
```

**Terminal 2 - Frontend:**
```bash
start-frontend.bat
```

### Method 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Method 3: One-Click Install & Start

```bash
INSTALL.bat
```

Then use the start scripts above.

---

## 🌐 Accessing the Application

Once both servers are running:

1. **Open your browser**
2. **Navigate to:** http://localhost:5173
3. **Login with:**
   - Candidate/Recruiter: Register a new account
   - Admin: admin@tanittalent.com / admin123

---

## 📚 Additional Resources

- **Getting Started:** See `GETTING_STARTED.md`
- **Setup Guide:** See `SETUP.md`
- **Developer Guide:** See `DEVELOPER_GUIDE.md`
- **Architecture:** See `ARCHITECTURE.md`
- **Full Documentation:** See `README.md`

---

## 🆘 Getting Help

If you encounter issues:

1. **Check the error message** - It usually tells you what's wrong
2. **Review this guide** - Most issues are covered here
3. **Check documentation** - See files listed above
4. **Restart your computer** - Solves many PATH issues
5. **Run as Administrator** - Some operations require admin rights

---

## 📝 Installation Scripts

We provide three installation scripts:

1. **INSTALL.bat** - One-click installer (launches PowerShell script)
2. **setup-environment.ps1** - Automated PowerShell installer
3. **setup-environment.bat** - Manual installation helper

Choose the one that works best for you!

---

## ✅ Post-Installation

After successful installation:

1. ✅ Change admin password
2. ✅ Create test accounts (candidate & recruiter)
3. ✅ Upload a test CV
4. ✅ Post a test job
5. ✅ Test the matching system

---

**Congratulations! You're ready to use TanitTalent! 🎉**

For any questions, refer to the documentation files or check the troubleshooting section above.
