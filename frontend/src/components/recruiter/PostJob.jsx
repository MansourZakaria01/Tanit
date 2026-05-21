import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    experienceLevel: '',
    salaryRange: '',
    requiredSkills: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const recruiterLinks = [
    { path: '/recruiter/dashboard', label: 'Dashboard' },
    { path: '/recruiter/post-job', label: 'Post Job' },
    { path: '/recruiter/my-jobs', label: 'My Jobs' }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const jobData = {
        ...formData,
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()).filter(s => s)
      };

      await api.post('/jobs', jobData);
      setMessage('Job posted successfully!');
      setTimeout(() => {
        navigate('/recruiter/my-jobs');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={recruiterLinks} role="recruiter" />
      
      <div className="flex-1 p-8 ml-64 flex items-center justify-center">
        <div className="w-full max-w-3xl">
          <h1 className="text-3xl font-bold text-brand-text mb-8">Post New Job</h1>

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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  />
                </div>

                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Company *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  />
                </div>

                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Job Type *</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Experience Level *</label>
                  <input
                    type="text"
                    name="experienceLevel"
                    value={formData.experienceLevel}
                    onChange={handleChange}
                    placeholder="e.g., Junior, Mid-level, Senior"
                    required
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  />
                </div>

                <div>
                  <label className="block text-brand-text mb-2 font-semibold">Salary Range</label>
                  <input
                    type="text"
                    name="salaryRange"
                    value={formData.salaryRange}
                    onChange={handleChange}
                    placeholder="e.g., $80k - $120k"
                    className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-brand-text mb-2 font-semibold">
                  Required Skills (comma-separated) *
                </label>
                <input
                  type="text"
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleChange}
                  placeholder="e.g., JavaScript, React, Node.js"
                  required
                  className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                />
              </div>

              <div>
                <label className="block text-brand-text mb-2 font-semibold">Job Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-8 py-3 font-semibold transition disabled:opacity-50"
              >
                {loading ? 'Posting...' : 'Post Job'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJob;

