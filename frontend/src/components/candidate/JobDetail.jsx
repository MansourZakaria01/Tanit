import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');

  const candidateLinks = [
    { path: '/candidate/dashboard', label: 'Dashboard' },
    { path: '/jobs', label: 'Browse Jobs' },
    { path: '/candidate/applications', label: 'My Applications' },
    { path: '/candidate/cv', label: 'Upload CV' }
  ];

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await api.get(`/jobs/${id}`);
      setJob(response.data);
    } catch (error) {
      console.error('Error fetching job:', error);
      setMessage('Job not found');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (role !== 'candidate') {
      setMessage('Only candidates can apply for jobs');
      return;
    }

    setApplying(true);
    setMessage('');

    try {
      await api.post(`/applications/apply/${id}`);
      setMessage('Application submitted successfully!');
      setTimeout(() => {
        navigate('/candidate/applications');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Application failed');
    } finally {
      setApplying(false);
    }
  };

  const showSidebar = isAuthenticated && role === 'candidate';

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
        {showSidebar && <Sidebar links={candidateLinks} role="candidate" />}
        <div className={`flex-1 flex items-center justify-center ${showSidebar ? 'ml-64' : ''}`}>
          <div className="text-[#F5F0EB] text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
        {showSidebar && <Sidebar links={candidateLinks} role="candidate" />}
        <div className={`flex-1 flex items-center justify-center ${showSidebar ? 'ml-64' : ''}`}>
          <div className="text-[#F5F0EB] text-xl">Job not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      {showSidebar && <Sidebar links={candidateLinks} role="candidate" />}
      
      <div className={`flex-1 p-8 ${showSidebar ? 'ml-64' : ''}`}>
        <button
          onClick={() => navigate('/jobs')}
          className="text-brand-muted hover:text-brand-text mb-6"
        >
          ← Back to Jobs
        </button>

        {message && (
          <div className={`px-4 py-3 rounded-lg mb-6 ${
            message.includes('success')
              ? 'bg-brand-success/20 border border-brand-success text-brand-success'
              : 'bg-red-900/20 border border-red-500 text-red-500'
          }`}>
            {message}
          </div>
        )}

        <div className="bg-brand-card border border-brand-border rounded-xl p-8">
          <h1 className="text-3xl font-bold text-brand-text mb-4">{job.title}</h1>
          <p className="text-xl text-brand-muted mb-6">{job.company}</p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-brand-muted mb-2">
                <span className="font-semibold">Location:</span> {job.location}
              </p>
              <p className="text-brand-muted mb-2">
                <span className="font-semibold">Type:</span> {job.type}
              </p>
            </div>
            <div>
              <p className="text-brand-muted mb-2">
                <span className="font-semibold">Experience:</span> {job.experienceLevel}
              </p>
              {job.salaryRange && (
                <p className="text-brand-muted mb-2">
                  <span className="font-semibold">Salary:</span> {job.salaryRange}
                </p>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-brand-text mb-3">Description</h3>
            <p className="text-brand-muted whitespace-pre-line">{job.description}</p>
          </div>

          {job.requiredSkills && job.requiredSkills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-bold text-brand-text mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.requiredSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-brand-bg text-brand-text rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleApply}
            disabled={applying || job.status !== 'active'}
            className="bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-8 py-3 font-semibold transition disabled:opacity-50"
          >
            {applying ? 'Applying...' : job.status !== 'active' ? 'Job Closed' : isAuthenticated ? 'Apply Now' : 'Sign In to Apply'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;

