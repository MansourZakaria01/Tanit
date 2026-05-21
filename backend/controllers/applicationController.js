import Application from '../models/Application.js';
import Job from '../models/Job.js';
import CV from '../models/CV.js';
import { calculateMatchScore } from '../utils/matchingEngine.js';

// @desc    Apply to a job
// @route   POST /api/applications/apply/:jobId
// @access  Private (candidate)
export const applyToJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.status !== 'active') {
      return res.status(400).json({ message: 'This job is no longer active' });
    }

    // Check if candidate has uploaded CV
    const cv = await CV.findOne({ candidate: req.user._id });
    if (!cv) {
      return res.status(400).json({ message: 'Please upload your CV first' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      candidate: req.user._id,
      job: jobId
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    // Calculate match score
    const matchScore = calculateMatchScore(cv.extractedText, job.requiredSkills);

    // Create application
    const application = await Application.create({
      candidate: req.user._id,
      job: jobId,
      cvPath: cv.filePath,
      cvText: cv.extractedText,
      matchScore
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get candidate's applications
// @route   GET /api/applications/candidate/mine
// @access  Private (candidate)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user._id })
      .populate('job', 'title company location type status')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applications for a specific job
// @route   GET /api/applications/recruiter/job/:jobId
// @access  Private (recruiter)
export const getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job owner
    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email profilePicture')
      .sort({ matchScore: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (recruiter)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate('job');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the job owner
    if (application.job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
