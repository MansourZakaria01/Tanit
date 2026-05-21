import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'candidate'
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      const response = await api.post('/auth/register', registerData);
      const { token, ...userData } = response.data;
      
      login(userData, token);

      // Redirect based on role
      if (userData.role === 'candidate') {
        navigate('/candidate/dashboard');
      } else if (userData.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
            <Zap className="w-7 h-7 text-[#F5F0EB]" fill="#F5F0EB" />
          </div>
          <span className="text-3xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            TanitTalent
          </span>
        </Link>

        {/* Register Card */}
        <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-8 shadow-2xl">
          <h1 className="text-3xl font-black text-[#F5F0EB] mb-2 text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Create Account
          </h1>
          <p className="text-[#A0A0A0] text-center mb-6">
            Join TanitTalent and start your journey
          </p>

          {error && (
            <div className="bg-red-900/20 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Role Toggle */}
          <div className="flex gap-2 mb-6 bg-[#0A0A0A] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: 'candidate' })}
              className={`flex-1 py-2 px-4 rounded-md transition-all font-medium ${
                formData.role === 'candidate'
                  ? 'bg-[#C0392B] text-[#F5F0EB]'
                  : 'text-[#A0A0A0] hover:text-[#F5F0EB]'
              }`}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Candidate
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: 'recruiter' })}
              className={`flex-1 py-2 px-4 rounded-md transition-all font-medium ${
                formData.role === 'recruiter'
                  ? 'bg-[#C0392B] text-[#F5F0EB]'
                  : 'text-[#A0A0A0] hover:text-[#F5F0EB]'
              }`}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Recruiter
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="text-[#F5F0EB] mb-2 block">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-[#F5F0EB] mb-2 block">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-[#F5F0EB] mb-2 block">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="text-[#F5F0EB] mb-2 block">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F0EB] placeholder:text-[#A0A0A0] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all"
              />
            </div>

            <div className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="accent-[#C0392B] mt-1" required />
              <label className="text-[#A0A0A0]">
                I agree to the{' '}
                <a href="#" className="text-[#C0392B] hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-[#C0392B] hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] py-6 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(192,57,43,0.5)]"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-[#A0A0A0] mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#C0392B] hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
