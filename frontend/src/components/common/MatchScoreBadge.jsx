const MatchScoreBadge = ({ score, size = 'md' }) => {
  const getColor = (score) => {
    if (score >= 80) return '#27AE60';
    if (score >= 60) return '#F39C12';
    return '#C0392B';
  };

  const sizes = {
    sm: { container: 'w-12 h-12', text: 'text-xs', strokeWidth: 3, radius: 21 },
    md: { container: 'w-16 h-16', text: 'text-sm', strokeWidth: 4, radius: 28 },
    lg: { container: 'w-24 h-24', text: 'text-xl', strokeWidth: 5, radius: 44 },
  };

  const { container, text, strokeWidth, radius } = sizes[size];
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = getColor(score);

  return (
    <div className={`${container} relative flex items-center justify-center`}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          stroke="#2A2A2A"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span 
        className={`absolute font-black text-[#F5F0EB] ${text}`}
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        {score}%
      </span>
    </div>
  );
};

export default MatchScoreBadge;
