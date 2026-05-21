import { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';
import api from '../../services/api';

const CVUpload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [currentCV, setCurrentCV] = useState(null);

  const candidateLinks = [
    { path: '/candidate/dashboard', label: 'Dashboard' },
    { path: '/jobs', label: 'Browse Jobs' },
    { path: '/candidate/applications', label: 'My Applications' },
    { path: '/candidate/cv', label: 'Upload CV' }
  ];

  useEffect(() => {
    fetchCurrentCV();
  }, []);

  const fetchCurrentCV = async () => {
    try {
      const response = await api.get('/candidate/cv');
      setCurrentCV(response.data);
    } catch (error) {
      console.log('No CV uploaded yet');
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setMessage('');
    } else {
      setMessage('Please select a PDF file');
      setFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setMessage('Please select a file');
      return;
    }

    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('cv', file);

    try {
      await api.post('/candidate/cv/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('CV uploaded successfully!');
      setFile(null);
      fetchCurrentCV();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={candidateLinks} role="candidate" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">Upload CV</h1>

        {currentCV && (
          <div className="bg-brand-success/20 border border-brand-success text-brand-success px-4 py-3 rounded-lg mb-6">
            CV uploaded on {new Date(currentCV.uploadedAt).toLocaleDateString()}
          </div>
        )}

        {message && (
          <div className={`px-4 py-3 rounded-lg mb-6 ${
            message.includes('success') 
              ? 'bg-brand-success/20 border border-brand-success text-brand-success'
              : 'bg-red-900/20 border border-red-500 text-red-500'
          }`}>
            {message}
          </div>
        )}

        <div className="bg-brand-card border border-brand-border rounded-xl p-6 max-w-2xl">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-brand-text mb-2 font-semibold">
                Select PDF File (Max 5MB)
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="w-full bg-brand-bg border border-brand-border text-brand-text rounded-lg px-4 py-3 focus:border-brand-red outline-none"
              />
              {file && (
                <p className="text-brand-muted mt-2">Selected: {file.name}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={uploading || !file}
              className="bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-6 py-3 font-semibold transition disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload CV'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-brand-border">
            <h3 className="text-brand-text font-semibold mb-2">Important:</h3>
            <ul className="text-brand-muted space-y-1 text-sm">
              <li>• Only PDF files are accepted</li>
              <li>• Maximum file size: 5MB</li>
              <li>• Your CV will be analyzed for job matching</li>
              <li>• Uploading a new CV will replace the existing one</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVUpload;

