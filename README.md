# TanitTalent - AI-Powered Tech Recruitment Platform

A full-stack web application that connects candidates and recruiters using AI-based CV analysis and job matching scoring.

## Tech Stack

- **Frontend:** React.js + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **File Handling:** Multer (CV/PDF uploads)
- **CV Parsing:** pdf-parse (extract text from uploaded CVs)
- **Matching Engine:** Custom scoring logic (keyword/skill comparison)

## Features

### For Candidates
- Upload CV (PDF format)
- Browse and filter job listings
- Apply to jobs with automatic match score calculation
- Track application status (Pending/Accepted/Rejected)
- View personalized match scores for each job

### For Recruiters
- Post job listings with required skills
- View all applications for posted jobs
- See ranked candidates sorted by match score
- Accept or reject applications
- Dashboard with statistics

### For Admins
- Manage all users (activate/deactivate accounts)
- Manage all job postings
- View platform-wide statistics
- Delete any job or user

## Project Structure

```
tanittalent/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── middleware/       # Auth, role, upload middleware
│   ├── utils/            # Matching engine
│   ├── config/           # Database configuration
│   ├── uploads/cvs/      # Uploaded CV files
│   ├── .env              # Environment variables
│   ├── server.js         # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── context/      # Auth context
    │   ├── services/     # API service
    │   ├── App.jsx       # Main app component
    │   ├── main.jsx      # Entry point
    │   └── index.css     # Global styles
    ├── index.html
    ├── package.json
    └── tailwind.config.js
```

## 🚀 Quick Installation

### One-Click Install (Windows)

**Double-click:** `INSTALL.bat`

This will automatically:
- ✅ Install Node.js, MongoDB, and Git
- ✅ Install all project dependencies
- ✅ Start MongoDB service
- ✅ Create admin user

**Or use the manual installation scripts:**
- `setup-environment.bat` - Interactive installer
- `setup-environment.ps1` - PowerShell automated installer

### Manual Installation

See **[INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)** for detailed instructions.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Quick Setup

1. **Install all dependencies:**
```bash
# Windows:
install-all.bat

# Or manually:
cd backend && npm install
cd ../frontend && npm install
```

2. **Start MongoDB:**
```bash
# Windows service:
net start MongoDB

# Or manually:
mongod
```

3. **Create admin user:**
```bash
cd backend
npm run seed
```

4. **Start the application:**

**Terminal 1 - Backend:**
```bash
start-backend.bat
# Or: cd backend && npm start
```

**Terminal 2 - Frontend:**
```bash
start-frontend.bat
# Or: cd frontend && npm run dev
```

5. **Open browser:** http://localhost:5173

### Detailed Setup

For detailed installation instructions, see:
- **[INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)** - Complete installation guide
- **[QUICK_START.md](QUICK_START.md)** - Quick reference
- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Step-by-step tutorial
- **[SETUP.md](SETUP.md)** - Detailed setup guide

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Candidate
- `GET /api/candidate/dashboard` - Get dashboard stats
- `GET /api/candidate/profile` - Get profile
- `PUT /api/candidate/profile` - Update profile
- `POST /api/candidate/cv/upload` - Upload CV
- `GET /api/candidate/cv` - Get CV info

### Jobs
- `GET /api/jobs` - Get all active jobs (with filters)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (recruiter only)
- `PUT /api/jobs/:id` - Update job (recruiter only)
- `DELETE /api/jobs/:id` - Delete job (recruiter only)
- `GET /api/jobs/recruiter/myjobs` - Get recruiter's jobs

### Applications
- `POST /api/applications/apply/:jobId` - Apply to job (candidate)
- `GET /api/applications/candidate/mine` - Get candidate's applications
- `GET /api/applications/recruiter/job/:jobId` - Get job applications (recruiter)
- `PUT /api/applications/:id/status` - Update application status (recruiter)

### Recruiter
- `GET /api/recruiter/dashboard` - Get dashboard stats
- `GET /api/recruiter/candidates/:jobId` - Get ranked candidates

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Update user status
- `GET /api/admin/jobs` - Get all jobs
- `DELETE /api/admin/jobs/:id` - Delete any job
- `GET /api/admin/stats` - Get platform statistics

## Default Admin Account

To create an admin account, register a user and manually update the role in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@tanittalent.com" },
  { $set: { role: "admin" } }
)
```

## Matching Algorithm

The AI matching engine calculates a score (0-100%) based on:
1. Extracts text from candidate's CV using pdf-parse
2. Compares CV text with job's required skills
3. Calculates percentage of matched skills
4. Score = (matched skills / total required skills) × 100

## Color Scheme

The application uses a dark theme with the following brand colors:
- Background: `#0A0A0A`
- Card: `#161616`
- Border: `#2A2A2A`
- Primary Red: `#C0392B`
- Dark Red: `#8B0000`
- Text: `#F5F0EB`
- Muted: `#A0A0A0`
- Success: `#27AE60`
- Warning: `#F39C12`

## Development Notes

- Backend uses ES6 modules (`"type": "module"` in package.json)
- Frontend uses Vite for fast development and building
- All routes are protected with JWT authentication
- Role-based access control for candidate, recruiter, and admin
- File uploads limited to PDF files, max 5MB
- CORS configured to allow requests from `http://localhost:5173`

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## License

ISC

## Author

TanitTalent Team
