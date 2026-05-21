import { useState, useEffect } from 'react';
import { FileText, X } from 'lucide-react';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCV, setSelectedCV] = useState(null);
  const [showCVModal, setShowCVModal] = useState(false);
  const [loadingCV, setLoadingCV] = useState(false);

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/jobs', label: 'Manage Jobs' },
    { path: '/admin/applications', label: 'Manage Applications' }
  ];

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      await api.put(`/admin/users/${userId}/status`, { isActive: !currentStatus });
      fetchUsers();
    } catch (error) {
      console.error('Error updating user status:', error);
    }
  };

  const handleViewCV = async (userId, userName) => {
    setLoadingCV(true);
    setShowCVModal(true);
    try {
      const response = await api.get(`/admin/users/${userId}/cv`);
      setSelectedCV({ ...response.data, userName });
    } catch (error) {
      console.error('Error fetching CV:', error);
      setSelectedCV({ error: 'CV not found or not uploaded yet', userName });
    } finally {
      setLoadingCV(false);
    }
  };

  const closeCVModal = () => {
    setShowCVModal(false);
    setSelectedCV(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex">
        <Sidebar links={adminLinks} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-brand-text text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={adminLinks} role="admin" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">Manage Users</h1>

        <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-brand-bg">
              <tr>
                <th className="text-left p-4 text-brand-text font-semibold">Name</th>
                <th className="text-left p-4 text-brand-text font-semibold">Email</th>
                <th className="text-left p-4 text-brand-text font-semibold">Role</th>
                <th className="text-left p-4 text-brand-text font-semibold">Status</th>
                <th className="text-left p-4 text-brand-text font-semibold">Joined</th>
                <th className="text-left p-4 text-brand-text font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-t border-brand-border">
                  <td className="p-4 text-brand-text">{user.name}</td>
                  <td className="p-4 text-brand-muted">{user.email}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full bg-brand-bg text-brand-text text-sm font-semibold">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.isActive 
                        ? 'bg-brand-success/20 text-brand-success'
                        : 'bg-red-900/20 text-red-500'
                    }`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4 text-brand-muted">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {user.role === 'candidate' && (
                        <button
                          onClick={() => handleViewCV(user._id, user.name)}
                          className="px-4 py-2 bg-[#C0392B]/20 text-[#C0392B] hover:bg-[#C0392B]/30 rounded-lg font-medium transition-all flex items-center gap-2"
                        >
                          <FileText className="w-4 h-4" />
                          View CV
                        </button>
                      )}
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => handleToggleStatus(user._id, user.isActive)}
                          className={`px-4 py-2 rounded-lg font-semibold transition ${
                            user.isActive
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-brand-success text-white hover:bg-green-700'
                          }`}
                        >
                          {user.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CV Modal */}
      {showCVModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#C0392B]" />
                <h2 className="text-2xl font-bold text-[#F5F0EB]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {selectedCV?.userName}'s CV
                </h2>
              </div>
              <button
                onClick={closeCVModal}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#2A2A2A] transition-colors"
              >
                <X className="w-6 h-6 text-[#A0A0A0]" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {loadingCV ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-[#A0A0A0] text-lg">Loading CV...</div>
                </div>
              ) : selectedCV?.error ? (
                <div className="bg-red-900/20 border border-red-500 text-red-500 px-6 py-4 rounded-lg">
                  {selectedCV.error}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* CV Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-4">
                      <p className="text-[#A0A0A0] text-sm mb-1">Uploaded Date</p>
                      <p className="text-[#F5F0EB] font-medium">
                        {selectedCV?.uploadedAt ? new Date(selectedCV.uploadedAt).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-4">
                      <p className="text-[#A0A0A0] text-sm mb-1">File Path</p>
                      <p className="text-[#F5F0EB] font-medium text-sm truncate">
                        {selectedCV?.filePath || 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Extracted Text */}
                  <div>
                    <h3 className="text-xl font-bold text-[#F5F0EB] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Extracted CV Content
                    </h3>
                    <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-6">
                      <p className="text-[#A0A0A0] whitespace-pre-wrap leading-relaxed">
                        {selectedCV?.extractedText || 'No content available'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#2A2A2A]">
              <button
                onClick={closeCVModal}
                className="px-6 py-2 bg-[#2A2A2A] text-[#F5F0EB] hover:bg-[#3A3A3A] rounded-lg font-medium transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;

