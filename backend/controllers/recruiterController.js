import Job from '../models/Job.js';
import Application from '../models/Application.js';

// @desc    Get recruiter dashboard stats
// @route   GET /api/recruiter/dashboard
// @access  Private (recruiter)
export const getDashboard = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id });
    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({ job: { $in: jobIds } });

    const stats = {
      activeJobs: jobs.filter(job => job.status === 'active').length,
      totalJobs: jobs.length,
      totalApplications: applications.length,
      pendingApplications: applications.filter(app => app.status === 'pending').length,
      acceptedApplications: applications.filter(app => app.status === 'accepted').length,
      rejectedApplications: applications.filter(app => app.status === 'rejected').length,
      averageMatchScore: applications.length > 0
        ? Math.round(applications.reduce((sum, app) => sum + app.matchScore, 0) / applications.length)
        : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ranked candidates for a job
// @route   GET /api/recruiter/candidates/:jobId
// @access  Private (recruiter)
export const getRankedCandidates = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job owner
    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const candidates = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email profilePicture')
      .sort({ matchScore: -1 });

    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
