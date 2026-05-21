import { Link } from 'react-router-dom';
import MatchScoreBadge from './MatchScoreBadge';

const JobCard = ({ job, showMatchScore, matchScore }) => {
  return (
    <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-all hover:shadow-lg hover:shadow-[#C0392B]/10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {job.title}
          </h3>
          <p className="text-[#C0392B] font-medium mb-3">{job.company}</p>
        </div>
        {showMatchScore && matchScore !== undefined && (
          <div className="flex flex-col items-center">
            <MatchScoreBadge score={matchScore} size="sm" />
            <span className="text-[#A0A0A0] text-xs mt-1">Match</span>
          </div>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-[#A0A0A0] text-sm">
          <span className="font-semibold text-[#F5F0EB]">Location:</span> {job.location}
        </p>
        <p className="text-[#A0A0A0] text-sm">
          <span className="font-semibold text-[#F5F0EB]">Type:</span> {job.type}
        </p>
        <p className="text-[#A0A0A0] text-sm">
          <span className="font-semibold text-[#F5F0EB]">Experience:</span> {job.experienceLevel}
        </p>
        {job.salaryRange && (
          <p className="text-[#A0A0A0] text-sm">
            <span className="font-semibold text-[#F5F0EB]">Salary:</span> {job.salaryRange}
          </p>
        )}
      </div>

      <div className="mb-4">
        <p className="text-[#A0A0A0] text-sm line-clamp-3">{job.description}</p>
      </div>

      {job.requiredSkills && job.requiredSkills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.requiredSkills.slice(0, 5).map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-[#0A0A0A] text-[#F5F0EB] text-xs rounded-full border border-[#2A2A2A]"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <Link
        to={`/jobs/${job._id}`}
        className="inline-block bg-[#C0392B] text-[#F5F0EB] hover:bg-[#8B0000] rounded-lg px-6 py-2 font-medium transition-all duration-200 hover:shadow-[0_0_20px_rgba(192,57,43,0.5)]"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
