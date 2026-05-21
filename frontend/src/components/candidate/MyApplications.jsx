import { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const candidateLinks = [
    { path: '/candidate/dashboard', label: 'Dashboard' },
    { path: '/jobs', label: 'Browse Jobs' },
    { path: '/candidate/applications', label: 'My Applications' },
    { path: '/candidate/cv', label: 'Upload CV' }
  ];

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/candidate/mine');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-brand-success/20 text-brand-success border-brand-success';
      case 'rejected':
        return 'bg-red-900/20 text-red-500 border-red-500';
      default:
        return 'bg-brand-warning/20 text-brand-warning border-brand-warning';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex">
        <Sidebar links={candidateLinks} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-brand-text text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={candidateLinks} role="candidate" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">My Applications</h1>

        {applications.length === 0 ? (
          <div className="bg-brand-card border border-brand-border rounded-xl p-8 text-center">
            <p className="text-brand-muted mb-4">You haven't applied to any jobs yet</p>
            <a
              href="/candidate/jobs"
              className="inline-block bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-6 py-3 font-semibold transition"
            >
              Browse Jobs
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => (
              <div
                key={application._id}
                className="bg-brand-card border border-brand-border rounded-xl p-6"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-brand-text mb-2">
                      {application.job?.title || 'Job Deleted'}
                    </h3>
                    <p className="text-brand-muted mb-2">{application.job?.company}</p>
                    <p className="text-brand-muted text-sm mb-4">
                      Applied on {new Date(application.appliedAt).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className={`px-4 py-2 rounded-lg border font-semibold ${getStatusColor(application.status)}`}>
                        {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-brand-muted">Match Score:</span>
                        <MatchScoreBadge score={application.matchScore} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;

