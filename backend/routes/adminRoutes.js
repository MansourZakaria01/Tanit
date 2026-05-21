import express from 'express';
import {
  getAllUsers,
  updateUserStatus,
  getAllJobs,
  deleteJob,
  getStats,
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
  getUserCV
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/users', getAllUsers);
router.put('/users/:id/status', updateUserStatus);
router.get('/users/:id/cv', getUserCV);
router.get('/jobs', getAllJobs);
router.delete('/jobs/:id', deleteJob);
router.get('/stats', getStats);
router.get('/applications', getAllApplications);
router.put('/applications/:id/status', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);

export default router;
