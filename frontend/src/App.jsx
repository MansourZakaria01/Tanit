import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Candidate Components
import CandidateDashboard from './components/candidate/CandidateDashboard';
import BrowseJobs from './components/candidate/BrowseJobs';
import JobDetail from './components/candidate/JobDetail';
import MyApplications from './components/candidate/MyApplications';
import CVUpload from './components/candidate/CVUpload';

// Recruiter Components
import RecruiterDashboard from './components/recruiter/RecruiterDashboard';
import PostJob from './components/recruiter/PostJob';
import MyJobs from './components/recruiter/MyJobs';
import ViewApplications from './components/recruiter/ViewApplications';
import CandidateRankings from './components/recruiter/CandidateRankings';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import ManageUsers from './components/admin/ManageUsers';
import ManageJobs from './components/admin/ManageJobs';
import ManageApplications from './components/admin/ManageApplications';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-brand-bg">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<BrowseJobs />} />
            <Route path="/jobs/:id" element={<JobDetail />} />

            {/* Candidate Routes */}
            <Route
              path="/candidate/dashboard"
              element={
                <ProtectedRoute allowedRoles={['candidate']}>
                  <CandidateDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/candidate/applications"
              element={
                <ProtectedRoute allowedRoles={['candidate']}>
                  <MyApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/candidate/cv"
              element={
                <ProtectedRoute allowedRoles={['candidate']}>
                  <CVUpload />
                </ProtectedRoute>
              }
            />

            {/* Recruiter Routes */}
            <Route
              path="/recruiter/dashboard"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/post-job"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <PostJob />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/my-jobs"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <MyJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/applications/:jobId"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <ViewApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/rankings/:jobId"
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <CandidateRankings />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/jobs"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/applications"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageApplications />
                </ProtectedRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
