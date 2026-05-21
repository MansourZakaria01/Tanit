import { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/jobs', label: 'Manage Jobs' },
    { path: '/admin/applications', label: 'Manage Applications' }
  ];

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/admin/jobs');
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await api.delete(`/admin/jobs/${jobId}`);
        fetchJobs();
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex">
        <Sidebar links={adminLinks} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-brand-text text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={adminLinks} role="admin" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">Manage Jobs</h1>

        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job._id} className="bg-brand-card border border-brand-border rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brand-text mb-2">{job.title}</h3>
                  <p className="text-brand-muted">{job.company} • {job.location}</p>
                  <p className="text-brand-muted text-sm mt-2">
                    Posted by: {job.recruiter?.name} ({job.recruiter?.email})
                  </p>
                  <p className="text-brand-muted text-sm">
                    Posted on {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-4 py-2 rounded-lg font-semibold ${
                  job.status === 'active' 
                    ? 'bg-brand-success/20 text-brand-success'
                    : 'bg-brand-muted/20 text-brand-muted'
                }`}>
                  {job.status}
                </span>
              </div>

              <button
                onClick={() => handleDelete(job._id)}
                className="bg-red-600 text-white hover:bg-red-700 rounded-lg px-4 py-2 font-semibold transition"
              >
                Delete Job
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;

