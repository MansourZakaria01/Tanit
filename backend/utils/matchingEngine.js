/**
 * Calculate match score between CV text and required skills
 * @param {String} cvText - Extracted text from candidate's CV
 * @param {Array} requiredSkills - Array of required skills for the job
 * @returns {Number} - Match score from 0 to 100
 */
export const calculateMatchScore = (cvText, requiredSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) return 0;
  if (!cvText || cvText.trim() === '') return 0;

  const lowerCV = cvText.toLowerCase();
  
  const matched = requiredSkills.filter(skill =>
    lowerCV.includes(skill.toLowerCase())
  );

  const score = (matched.length / requiredSkills.length) * 100;
  return Math.round(score);
};
