import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-lg border-b border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-[#F5F0EB]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h8l-2 8 10-12h-8l2-8z"/>
            </svg>
          </div>
          <span className="text-2xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            TanitTalent
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link
                to="/jobs"
                className="text-[#A0A0A0] hover:text-[#F5F0EB] transition-colors font-medium"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Browse Jobs
              </Link>
              <span className="text-[#F5F0EB] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                Welcome, {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-[#C0392B] text-[#F5F0EB] hover:bg-[#8B0000] rounded-lg px-6 py-2 font-semibold transition-all shadow-lg shadow-[#C0392B]/20 hover:shadow-[#C0392B]/40"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/jobs"
                className="text-[#A0A0A0] hover:text-[#F5F0EB] transition-colors font-medium"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Browse Jobs
              </Link>
              <Link
                to="/login"
                className="text-[#A0A0A0] hover:text-[#F5F0EB] transition-colors font-medium"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-[#C0392B] text-[#F5F0EB] hover:bg-[#8B0000] rounded-lg px-6 py-2 font-semibold transition-all shadow-lg shadow-[#C0392B]/20 hover:shadow-[#C0392B]/40"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
