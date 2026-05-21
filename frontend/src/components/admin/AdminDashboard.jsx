import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield,
  Users,
  Briefcase,
  FileText,
  TrendingUp
} from 'lucide-react';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/jobs', label: 'Manage Jobs' },
    { path: '/admin/applications', label: 'Manage Applications' }
  ];

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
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
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#C0392B]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#C0392B]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Total Users</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalUsers || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#F39C12]/10 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#F39C12]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Total Jobs</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalJobs || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#27AE60]/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#27AE60]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Total Applications</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalApplications || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#C0392B]/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#C0392B]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Active Today</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.activeToday || 0}
            </p>
          </div>
        </div>

        {/* User Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <h3 className="text-[#A0A0A0] text-sm mb-2">Candidates</h3>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalCandidates || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <h3 className="text-[#A0A0A0] text-sm mb-2">Recruiters</h3>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalRecruiters || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <h3 className="text-[#A0A0A0] text-sm mb-2">Active Jobs</h3>
            <p className="text-3xl font-black text-[#27AE60]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.activeJobs || 0}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/admin/users">
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-all hover:shadow-lg hover:shadow-[#C0392B]/10 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
                    <Users className="w-7 h-7 text-[#F5F0EB]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F5F0EB] mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Manage Users
                    </h3>
                    <p className="text-[#A0A0A0] text-sm">
                      View and manage all platform users
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/admin/jobs">
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-all hover:shadow-lg hover:shadow-[#C0392B]/10 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
                    <Briefcase className="w-7 h-7 text-[#F5F0EB]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F5F0EB] mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Manage Jobs
                    </h3>
                    <p className="text-[#A0A0A0] text-sm">
                      Oversee all job postings on the platform
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/admin/applications">
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-all hover:shadow-lg hover:shadow-[#C0392B]/10 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
                    <FileText className="w-7 h-7 text-[#F5F0EB]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F5F0EB] mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Manage Applications
                    </h3>
                    <p className="text-[#A0A0A0] text-sm">
                      View and manage all job applications
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Platform Reports */}
        <section className="mt-8">
          <h2 className="text-2xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Platform Reports
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
              <h3 className="text-lg font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                User Activity
              </h3>
              <p className="text-[#A0A0A0] mb-4">
                Track user engagement and activity patterns
              </p>
              <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] px-6 py-2 rounded-lg font-medium transition-all">
                Generate Report
              </button>
            </div>

            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
              <h3 className="text-lg font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Job Performance
              </h3>
              <p className="text-[#A0A0A0] mb-4">
                Analyze job posting success rates and metrics
              </p>
              <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] px-6 py-2 rounded-lg font-medium transition-all">
                Generate Report
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
