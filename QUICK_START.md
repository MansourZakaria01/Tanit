# TanitTalent - Quick Start Guide

## 🚀 Installation (Choose One)

### Option 1: One-Click Install (Easiest)
```bash
# Double-click this file:
INSTALL.bat
```

### Option 2: Manual Install
```bash
# 1. Install Node.js from: https://nodejs.org
# 2. Install MongoDB from: https://www.mongodb.com/try/download/community
# 3. Run:
cd tanittalent
install-all.bat
```

---

## ▶️ Starting the Application

### Quick Start (Two Terminals)

**Terminal 1:**
```bash
start-backend.bat
```

**Terminal 2:**
```bash
start-frontend.bat
```

### Manual Start

**Terminal 1:**
```bash
cd backend
npm start
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Access the Application

**Open browser:** http://localhost:5173

---

## 👤 Default Accounts

### Admin
- **Email:** admin@tanittalent.com
- **Password:** admin123

### Create Your Own
- Click "Register" to create candidate or recruiter account

---

## 📋 Common Commands

### Backend
```bash
cd backend
npm start          # Start server
npm run dev        # Start with auto-reload
npm run seed       # Create admin user
```

### Frontend
```bash
cd frontend
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

### MongoDB
```bash
mongod             # Start MongoDB manually
net start MongoDB  # Start MongoDB service (Windows)
mongosh            # Open MongoDB shell
```

---

## 🔧 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
sc query MongoDB

# Start MongoDB
net start MongoDB
```

### Port already in use
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Dependencies issue
```bash
# Reinstall dependencies
cd backend
rmdir /s /q node_modules
npm install
```

---

## 📚 Documentation

- **Installation:** `INSTALLATION_GUIDE.md`
- **Getting Started:** `GETTING_STARTED.md`
- **Setup Details:** `SETUP.md`
- **Development:** `DEVELOPER_GUIDE.md`
- **Full Docs:** `README.md`

---

## ✅ Verification Checklist

- [ ] Node.js installed: `node --version`
- [ ] MongoDB running: `sc query MongoDB`
- [ ] Backend running: http://localhost:5000
- [ ] Frontend running: http://localhost:5173
- [ ] Can access landing page
- [ ] Can login/register

---

## 🎯 Quick Test

1. Register as candidate
2. Upload a CV (PDF)
3. Register as recruiter (different email)
4. Post a job with skills
5. Login as candidate
6. Apply to the job
7. See your match score!

---

**Need help?** Check `INSTALLATION_GUIDE.md` for detailed troubleshooting.
