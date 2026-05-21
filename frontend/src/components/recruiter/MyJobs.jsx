import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const recruiterLinks = [
    { path: '/recruiter/dashboard', label: 'Dashboard' },
    { path: '/recruiter/post-job', label: 'Post Job' },
    { path: '/recruiter/my-jobs', label: 'My Jobs' }
  ];

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs/recruiter/myjobs');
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
        await api.delete(`/jobs/${jobId}`);
        fetchJobs();
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
        <Sidebar links={recruiterLinks} role="recruiter" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-[#F5F0EB] text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={recruiterLinks} role="recruiter" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">My Jobs</h1>

        {jobs.length === 0 ? (
          <div className="bg-brand-card border border-brand-border rounded-xl p-8 text-center">
            <p className="text-brand-muted mb-4">You haven't posted any jobs yet</p>
            <Link
              to="/recruiter/post-job"
              className="inline-block bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-6 py-3 font-semibold transition"
            >
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job._id} className="bg-brand-card border border-brand-border rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-text mb-2">{job.title}</h3>
                    <p className="text-brand-muted">{job.company} • {job.location}</p>
                    <p className="text-brand-muted text-sm mt-2">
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

                <div className="flex gap-2">
                  <Link
                    to={`/recruiter/applications/${job._id}`}
                    className="bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-4 py-2 font-semibold transition"
                  >
                    View Applications
                  </Link>
                  <Link
                    to={`/recruiter/rankings/${job._id}`}
                    className="bg-brand-card border border-brand-border text-brand-text hover:border-brand-red rounded-lg px-4 py-2 font-semibold transition"
                  >
                    View Rankings
                  </Link>
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="ml-auto bg-red-600 text-white hover:bg-red-700 rounded-lg px-4 py-2 font-semibold transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJobs;

