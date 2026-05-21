import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  User, 
  LogOut,
  Briefcase,
  PlusCircle,
  Users,
  BarChart3,
  Shield,
  Settings,
  Upload
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ links, role }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Icon mapping
  const iconMap = {
    'Dashboard': LayoutDashboard,
    'Browse Jobs': Search,
    'My Applications': Briefcase,
    'Upload CV': Upload,
    'Post Job': PlusCircle,
    'My Jobs': FileText,
    'View Applications': FileText,
    'Candidates': Users,
    'Analytics': BarChart3,
    'Manage Users': Users,
    'Manage Jobs': Briefcase,
    'Reports': FileText,
    'Settings': Settings,
    'Profile': User
  };

  const getIcon = (label) => {
    const IconComponent = iconMap[label] || LayoutDashboard;
    return IconComponent;
  };

  const getRoleLabel = () => {
    if (role === 'admin') return 'Admin Panel';
    if (role === 'recruiter') return 'Recruiter Portal';
    return '';
  };

  return (
    <aside className="w-64 bg-[#161616] border-r border-[#2A2A2A] fixed left-0 top-16 bottom-0 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-[#2A2A2A]">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-[#F5F0EB]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              TanitTalent
            </h1>
            {getRoleLabel() && (
              <p className="text-[#A0A0A0] text-xs">{getRoleLabel()}</p>
            )}
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 overflow-y-auto">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = getIcon(link.label);
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-2 ${
                isActive
                  ? 'bg-[#C0392B] text-[#F5F0EB] border-l-4 border-[#8B0000]'
                  : 'text-[#A0A0A0] hover:bg-[#0A0A0A] hover:text-[#F5F0EB]'
              }`}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Section */}
      <div className="p-4 border-t border-[#2A2A2A]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-[#A0A0A0] hover:bg-[#0A0A0A] hover:text-[#F5F0EB]"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
