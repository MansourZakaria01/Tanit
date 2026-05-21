import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import MatchScoreBadge from '../common/MatchScoreBadge';
import api from '../../services/api';

const CandidateRankings = () => {
  const { jobId } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const recruiterLinks = [
    { path: '/recruiter/dashboard', label: 'Dashboard' },
    { path: '/recruiter/post-job', label: 'Post Job' },
    { path: '/recruiter/my-jobs', label: 'My Jobs' }
  ];

  useEffect(() => {
    fetchCandidates();
  }, [jobId]);

  const fetchCandidates = async () => {
    try {
      const response = await api.get(`/recruiter/candidates/${jobId}`);
      setCandidates(response.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
        <Sidebar links={recruiterLinks} role="recruiter" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-[#F5F0EB] text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar links={recruiterLinks} role="recruiter" />
      
      <div className="flex-1 p-8 ml-64">
        <h1 className="text-3xl font-bold text-brand-text mb-8">Candidate Rankings</h1>

        {candidates.length === 0 ? (
          <div className="bg-brand-card border border-brand-border rounded-xl p-8 text-center">
            <p className="text-brand-muted">No candidates yet</p>
          </div>
        ) : (
          <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-brand-bg">
                <tr>
                  <th className="text-left p-4 text-brand-text font-semibold">Rank</th>
                  <th className="text-left p-4 text-brand-text font-semibold">Candidate</th>
                  <th className="text-left p-4 text-brand-text font-semibold">Email</th>
                  <th className="text-left p-4 text-brand-text font-semibold">Match Score</th>
                  <th className="text-left p-4 text-brand-text font-semibold">Status</th>
                  <th className="text-left p-4 text-brand-text font-semibold">Applied</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate, index) => (
                  <tr key={candidate._id} className="border-t border-brand-border">
                    <td className="p-4 text-brand-text font-bold">#{index + 1}</td>
                    <td className="p-4 text-brand-text">{candidate.candidate?.name}</td>
                    <td className="p-4 text-brand-muted">{candidate.candidate?.email}</td>
                    <td className="p-4">
                      <MatchScoreBadge score={candidate.matchScore} />
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        candidate.status === 'accepted' ? 'bg-brand-success/20 text-brand-success' :
                        candidate.status === 'rejected' ? 'bg-red-900/20 text-red-500' :
                        'bg-brand-warning/20 text-brand-warning'
                      }`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="p-4 text-brand-muted">
                      {new Date(candidate.appliedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateRankings;

