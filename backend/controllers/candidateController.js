import User from '../models/User.js';
import CV from '../models/CV.js';
import Application from '../models/Application.js';
import pdf from 'pdf-parse';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get candidate dashboard stats
// @route   GET /api/candidate/dashboard
// @access  Private (candidate)
export const getDashboard = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user._id });
    
    const stats = {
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

// @desc    Get candidate profile
// @route   GET /api/candidate/profile
// @access  Private (candidate)
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update candidate profile
// @route   PUT /api/candidate/profile
// @access  Private (candidate)
export const updateProfile = async (req, res) => {
  try {
    const { name, profilePicture } = req.body;

    const user = await User.findById(req.user._id);

    if (user) {
      user.name = name || user.name;
      user.profilePicture = profilePicture || user.profilePicture;

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        profilePicture: updatedUser.profilePicture
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload CV
// @route   POST /api/candidate/cv/upload
// @access  Private (candidate)
export const uploadCV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    const filePath = req.file.path;

    // Extract text from PDF
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdf(dataBuffer);
    const extractedText = pdfData.text;

    // Check if CV already exists for this candidate
    let cv = await CV.findOne({ candidate: req.user._id });

    if (cv) {
      // Delete old file
      if (fs.existsSync(cv.filePath)) {
        fs.unlinkSync(cv.filePath);
      }
      // Update existing CV
      cv.filePath = filePath;
      cv.extractedText = extractedText;
      cv.uploadedAt = Date.now();
      await cv.save();
    } else {
      // Create new CV
      cv = await CV.create({
        candidate: req.user._id,
        filePath,
        extractedText
      });
    }

    res.status(201).json({
      message: 'CV uploaded successfully',
      cv: {
        _id: cv._id,
        uploadedAt: cv.uploadedAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current CV info
// @route   GET /api/candidate/cv
// @access  Private (candidate)
export const getCV = async (req, res) => {
  try {
    const cv = await CV.findOne({ candidate: req.user._id });
    
    if (!cv) {
      return res.status(404).json({ message: 'No CV found' });
    }

    res.json({
      _id: cv._id,
      uploadedAt: cv.uploadedAt,
      hasCV: true
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
