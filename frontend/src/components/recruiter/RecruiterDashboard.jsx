import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell,
  Briefcase,
  Users,
  CheckCircle,
  TrendingUp,
  PlusCircle
} from 'lucide-react';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const RecruiterDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentApplications, setRecentApplications] = useState([]);

  const recruiterLinks = [
    { path: '/recruiter/dashboard', label: 'Dashboard' },
    { path: '/recruiter/post-job', label: 'Post Job' },
    { path: '/recruiter/my-jobs', label: 'My Jobs' }
  ];

  useEffect(() => {
    fetchDashboard();
    fetchRecentApplications();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/recruiter/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentApplications = async () => {
    try {
      const response = await api.get('/applications/recruiter/recent?limit=5');
      setRecentApplications(response.data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-[#F39C12] bg-[#F39C12]/10';
      case 'accepted':
        return 'text-[#27AE60] bg-[#27AE60]/10';
      case 'rejected':
        return 'text-[#C0392B] bg-[#C0392B]/10';
      default:
        return 'text-[#A0A0A0] bg-[#2A2A2A]';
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
      <Sidebar links={recruiterLinks} role="recruiter" />
      
      <div className="flex-1 p-8 ml-64">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#C0392B]/10 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#C0392B]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Active Jobs</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.activeJobs || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#F39C12]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#F39C12]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Total Applications</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalApplications || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#27AE60]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#27AE60]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Pending Review</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.pendingApplications || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#C0392B]/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#C0392B]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Avg Match Score</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.averageMatchScore || 0}%
            </p>
          </div>
        </div>

        {/* Quick Action Banner */}
        <div className="bg-gradient-to-r from-[#8B0000] to-[#C0392B] rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Need more talent?
              </h2>
              <p className="text-[#F5F0EB]/90">
                Post a new job and let our AI find the perfect candidates
              </p>
            </div>
            <Link to="/recruiter/post-job">
              <button className="bg-[#F5F0EB] text-[#8B0000] hover:bg-white font-bold px-8 py-3 rounded-lg transition-all flex items-center gap-2">
                <PlusCircle className="w-5 h-5" />
                Post New Job
              </button>
            </Link>
          </div>
        </div>

        {/* Recent Applications */}
        <section>
          <h2 className="text-2xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Recent Applications
          </h2>

          {recentApplications.length > 0 ? (
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#0A0A0A]">
                  <tr>
                    <th className="text-left py-3 px-6 text-[#A0A0A0] text-sm font-medium uppercase tracking-wider">
                      Candidate
                    </th>
                    <th className="text-left py-3 px-6 text-[#A0A0A0] text-sm font-medium uppercase tracking-wider">
                      Job
                    </th>
                    <th className="text-left py-3 px-6 text-[#A0A0A0] text-sm font-medium uppercase tracking-wider">
                      Match Score
                    </th>
                    <th className="text-left py-3 px-6 text-[#A0A0A0] text-sm font-medium uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left py-3 px-6 text-[#A0A0A0] text-sm font-medium uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentApplications.map((app, index) => (
                    <tr key={index} className="border-t border-[#2A2A2A] hover:bg-[#0A0A0A] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C0392B] to-[#8B0000] flex items-center justify-center text-[#F5F0EB] font-bold text-sm">
                            {app.candidate?.name?.charAt(0) || 'U'}
                          </div>
                          <p className="text-[#F5F0EB] font-medium">{app.candidate?.name || 'Unknown'}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-[#A0A0A0]">{app.job?.title || 'N/A'}</td>
                      <td className="py-4 px-6">
                        <MatchScoreBadge score={app.matchScore || 0} size="sm" />
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#A0A0A0]">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-8 text-center">
              <p className="text-[#A0A0A0]">No recent applications</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
