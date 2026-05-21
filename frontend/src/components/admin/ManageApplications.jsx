import { useState, useEffect } from 'react';
import { FileText, User, Briefcase, Calendar, TrendingUp } from 'lucide-react';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/jobs', label: 'Manage Jobs' },
    { path: '/admin/applications', label: 'Manage Applications' }
  ];

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/admin/applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      await api.put(`/admin/applications/${applicationId}/status`, { status: newStatus });
      setApplications(applications.map(app => 
        app._id === applicationId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('Failed to update application status');
    }
  };

  const handleDeleteApplication = async (applicationId) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    try {
      await api.delete(`/admin/applications/${applicationId}`);
      setApplications(applications.filter(app => app._id !== applicationId));
    } catch (error) {
      console.error('Error deleting application:', error);
      alert('Failed to delete application');
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-[#F39C12]/20 text-[#F39C12] border-[#F39C12]/30';
      case 'accepted':
        return 'bg-[#27AE60]/20 text-[#27AE60] border-[#27AE60]/30';
      case 'rejected':
        return 'bg-[#E74C3C]/20 text-[#E74C3C] border-[#E74C3C]/30';
      default:
        return 'bg-[#A0A0A0]/20 text-[#A0A0A0] border-[#A0A0A0]/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-[#F5F0EB] text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={adminLinks} role="admin" />
      
      <div className="flex-1 p-8 ml-64">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Manage Applications
            </h1>
            <p className="text-[#A0A0A0]">
              View and manage all job applications on the platform
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-[#A0A0A0]" />
              <p className="text-[#A0A0A0] text-sm">Total</p>
            </div>
            <p className="text-2xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {applications.length}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-[#F39C12]" />
              <p className="text-[#A0A0A0] text-sm">Pending</p>
            </div>
            <p className="text-2xl font-black text-[#F39C12]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {applications.filter(app => app.status === 'pending').length}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-[#27AE60]" />
              <p className="text-[#A0A0A0] text-sm">Accepted</p>
            </div>
            <p className="text-2xl font-black text-[#27AE60]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {applications.filter(app => app.status === 'accepted').length}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-[#E74C3C]" />
              <p className="text-[#A0A0A0] text-sm">Rejected</p>
            </div>
            <p className="text-2xl font-black text-[#E74C3C]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {applications.filter(app => app.status === 'rejected').length}
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-[#C0392B] text-[#F5F0EB]'
                : 'bg-[#161616] text-[#A0A0A0] border border-[#2A2A2A] hover:border-[#C0392B]'
            }`}
          >
            All ({applications.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              filter === 'pending'
                ? 'bg-[#F39C12] text-[#F5F0EB]'
                : 'bg-[#161616] text-[#A0A0A0] border border-[#2A2A2A] hover:border-[#F39C12]'
            }`}
          >
            Pending ({applications.filter(app => app.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('accepted')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              filter === 'accepted'
                ? 'bg-[#27AE60] text-[#F5F0EB]'
                : 'bg-[#161616] text-[#A0A0A0] border border-[#2A2A2A] hover:border-[#27AE60]'
            }`}
          >
            Accepted ({applications.filter(app => app.status === 'accepted').length})
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              filter === 'rejected'
                ? 'bg-[#E74C3C] text-[#F5F0EB]'
                : 'bg-[#161616] text-[#A0A0A0] border border-[#2A2A2A] hover:border-[#E74C3C]'
            }`}
          >
            Rejected ({applications.filter(app => app.status === 'rejected').length})
          </button>
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-12 text-center">
            <FileText className="w-16 h-16 text-[#A0A0A0] mx-auto mb-4" />
            <p className="text-[#A0A0A0] text-lg">No applications found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((application) => (
              <div
                key={application._id}
                className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B]/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Briefcase className="w-5 h-5 text-[#C0392B]" />
                      <h3 className="text-xl font-bold text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {application.job?.title || 'Job Title'}
                      </h3>
                      <MatchScoreBadge score={application.matchScore} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#A0A0A0]" />
                        <span className="text-[#A0A0A0]">
                          Candidate: <span className="text-[#F5F0EB] font-medium">{application.candidate?.name || 'N/A'}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#A0A0A0]" />
                        <span className="text-[#A0A0A0]">
                          Company: <span className="text-[#F5F0EB] font-medium">{application.job?.company || 'N/A'}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#A0A0A0]" />
                        <span className="text-[#A0A0A0]">
                          Applied: <span className="text-[#F5F0EB] font-medium">
                            {new Date(application.appliedAt).toLocaleDateString()}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[#A0A0A0] text-sm">Status:</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(application.status)}`}>
                        {application.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#2A2A2A]">
                  <button
                    onClick={() => handleStatusChange(application._id, 'pending')}
                    disabled={application.status === 'pending'}
                    className="px-4 py-2 bg-[#F39C12]/20 text-[#F39C12] hover:bg-[#F39C12]/30 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Set Pending
                  </button>
                  <button
                    onClick={() => handleStatusChange(application._id, 'accepted')}
                    disabled={application.status === 'accepted'}
                    className="px-4 py-2 bg-[#27AE60]/20 text-[#27AE60] hover:bg-[#27AE60]/30 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleStatusChange(application._id, 'rejected')}
                    disabled={application.status === 'rejected'}
                    className="px-4 py-2 bg-[#E74C3C]/20 text-[#E74C3C] hover:bg-[#E74C3C]/30 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleDeleteApplication(application._id)}
                    className="ml-auto px-4 py-2 bg-red-900/20 text-red-500 hover:bg-red-900/30 rounded-lg font-medium transition-all"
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

export default ManageApplications;
