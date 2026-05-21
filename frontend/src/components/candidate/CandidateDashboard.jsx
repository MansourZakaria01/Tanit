import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  User, 
  Bell,
  Briefcase,
  TrendingUp,
  Eye,
  Upload
} from 'lucide-react';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const CandidateDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentJobs, setRecentJobs] = useState([]);

  const candidateLinks = [
    { path: '/candidate/dashboard', label: 'Dashboard' },
    { path: '/jobs', label: 'Browse Jobs' },
    { path: '/candidate/applications', label: 'My Applications' },
    { path: '/candidate/cv', label: 'Upload CV' }
  ];

  useEffect(() => {
    fetchDashboard();
    fetchRecentJobs();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/candidate/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentJobs = async () => {
    try {
      const response = await api.get('/jobs?limit=3');
      setRecentJobs(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching jobs:', error);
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
      <Sidebar links={candidateLinks} role="candidate" />
      
      <div className="flex-1 p-8 ml-64">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#C0392B]/10 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#C0392B]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Total Applications</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.totalApplications || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#F39C12]/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#F39C12]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Pending</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.pendingApplications || 0}
            </p>
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#27AE60]/10 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#27AE60]" />
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm mb-1">Accepted</p>
            <p className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {stats?.acceptedApplications || 0}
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

        {/* Recommended Jobs */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Recommended Jobs
            </h2>
            <Link to="/candidate/jobs">
              <button className="border border-[#2A2A2A] text-[#C0392B] hover:bg-[#C0392B] hover:text-[#F5F0EB] px-4 py-2 rounded-lg font-medium transition-all">
                View All
              </button>
            </Link>
          </div>

          <div className="space-y-4">
            {recentJobs.length > 0 ? (
              recentJobs.map((job) => (
                <div
                  key={job._id}
                  className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-colors"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {job.title}
                      </h3>
                      <p className="text-[#A0A0A0] mb-3">
                        {job.company} • {job.location} • {job.type}
                      </p>
                      <div className="flex items-center gap-4">
                        <Link to={`/jobs/${job._id}`}>
                          <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] px-6 py-2 rounded-lg font-medium transition-all">
                            Apply Now
                          </button>
                        </Link>
                        <button className="text-[#A0A0A0] hover:text-[#F5F0EB] text-sm">
                          Save for later
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[#A0A0A0] text-xs mb-2">Match Score</span>
                      <MatchScoreBadge score={Math.floor(Math.random() * 30) + 70} size="md" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-8 text-center">
                <p className="text-[#A0A0A0]">No jobs available at the moment</p>
              </div>
            )}
          </div>
        </section>

        {/* CV Upload Widget */}
        <section>
          <h2 className="text-2xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Your CV
          </h2>

          <div className="bg-[#161616] border-2 border-dashed border-[#2A2A2A] rounded-xl p-12 text-center hover:border-[#C0392B] transition-colors">
            <Upload className="w-12 h-12 text-[#C0392B] mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Upload your CV
            </h3>
            <p className="text-[#A0A0A0] mb-4">
              Drag and drop your PDF file here, or click to browse
            </p>
            <Link to="/candidate/cv">
              <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] px-6 py-3 rounded-lg font-medium transition-all">
                Select File
              </button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CandidateDashboard;
