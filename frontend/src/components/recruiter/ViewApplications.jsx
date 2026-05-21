import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const ViewApplications = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const recruiterLinks = [
    { path: '/recruiter/dashboard', label: 'Dashboard' },
    { path: '/recruiter/post-job', label: 'Post Job' },
    { path: '/recruiter/my-jobs', label: 'My Jobs' }
  ];

  useEffect(() => {
    fetchApplications();
  }, [jobId]);

  const fetchApplications = async () => {
    try {
      const response = await api.get(`/applications/recruiter/job/${jobId}`);
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      await api.put(`/applications/${applicationId}/status`, { status });
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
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
        <h1 className="text-3xl font-bold text-brand-text mb-8">Applications</h1>

        {applications.length === 0 ? (
          <div className="bg-brand-card border border-brand-border rounded-xl p-8 text-center">
            <p className="text-brand-muted">No applications yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="bg-brand-card border border-brand-border rounded-xl p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-brand-text mb-2">
                      {app.candidate?.name}
                    </h3>
                    <p className="text-brand-muted mb-2">{app.candidate?.email}</p>
                    <p className="text-brand-muted text-sm mb-4">
                      Applied on {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <MatchScoreBadge score={app.matchScore} />
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleStatusUpdate(app._id, 'accepted')}
                    disabled={app.status === 'accepted'}
                    className="bg-brand-success text-white hover:bg-green-700 rounded-lg px-4 py-2 font-semibold transition disabled:opacity-50"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(app._id, 'rejected')}
                    disabled={app.status === 'rejected'}
                    className="bg-red-600 text-white hover:bg-red-700 rounded-lg px-4 py-2 font-semibold transition disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <span className="ml-auto px-4 py-2 rounded-lg bg-brand-bg text-brand-text">
                    Status: {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplications;

