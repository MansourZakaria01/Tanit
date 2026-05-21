import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import JobCard from '../common/JobCard';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const BrowseJobs = () => {
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    title: '',
    location: '',
    type: ''
  });

  const candidateLinks = [
    { path: '/candidate/dashboard', label: 'Dashboard' },
    { path: '/jobs', label: 'Browse Jobs' },
    { path: '/candidate/applications', label: 'My Applications' },
    { path: '/candidate/cv', label: 'Upload CV' }
  ];

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.title) params.append('title', filters.title);
      if (filters.location) params.append('location', filters.location);
      if (filters.type) params.append('type', filters.type);

      const response = await api.get(`/jobs?${params.toString()}`);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchJobs();
  };

  const handleReset = () => {
    setFilters({ title: '', location: '', type: '' });
    setLoading(true);
    setTimeout(() => fetchJobs(), 100);
  };

  const showSidebar = isAuthenticated && role === 'candidate';

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      {showSidebar && <Sidebar links={candidateLinks} role="candidate" />}
      
      <div className={`flex-1 p-8 ${showSidebar ? 'ml-64' : ''}`}>
        <h1 className="text-3xl font-bold text-brand-text mb-8">Browse Jobs</h1>

        <div className="bg-brand-card border border-brand-border rounded-xl p-6 mb-8">
          <form onSubmit={handleSearch} className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              name="title"
              placeholder="Job title..."
              value={filters.title}
              onChange={handleFilterChange}
              className="bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
            />
            <input
              type="text"
              name="location"
              placeholder="Location..."
              value={filters.location}
              onChange={handleFilterChange}
              className="bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
            />
            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-4 py-3 font-semibold transition"
              >
                Search
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-3 bg-brand-bg border border-brand-border text-brand-text hover:border-brand-red rounded-lg transition"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="text-center text-brand-text">Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <div className="text-center text-brand-muted">No jobs found</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseJobs;

