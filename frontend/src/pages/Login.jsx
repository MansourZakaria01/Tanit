import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', formData);
      const { token, ...userData } = response.data;
      
      login(userData, token);

      // Redirect based on role
      if (userData.role === 'candidate') {
        navigate('/candidate/dashboard');
      } else if (userData.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else if (userData.role === 'admin') {
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6 py-12" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C0392B]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
            <svg className="w-7 h-7 text-[#F5F0EB]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h8l-2 8 10-12h-8l2-8z"/>
            </svg>
          </div>
          <span className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            TanitTalent
          </span>
        </Link>

        {/* Login Card */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-8 shadow-2xl">
          <h1 className="text-3xl font-black text-[#F5F0EB] mb-2 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Welcome Back
          </h1>
          <p className="text-[#A0A0A0] text-center mb-6">
            Sign in to your account
          </p>

          {error && (
            <div className="bg-red-900/20 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#F5F0EB] mb-2 font-medium" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20 outline-none transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            <div>
              <label className="block text-[#F5F0EB] mb-2 font-medium" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20 outline-none transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] py-4 rounded-lg font-bold transition-all shadow-lg shadow-[#C0392B]/20 hover:shadow-[#C0392B]/40 disabled:opacity-50"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-[#A0A0A0] mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#C0392B] hover:underline font-medium">
              Register now
            </Link>
          </p>
        </div>

        {/* Admin Link */}
        <p className="text-center text-[#A0A0A0] text-sm mt-6">
          <span className="hover:text-[#C0392B] transition-colors cursor-pointer">
            Admin? Use admin@tanittalent.com
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
