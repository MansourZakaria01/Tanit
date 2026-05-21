import express from 'express';
import {
  getDashboard,
  getProfile,
  updateProfile,
  uploadCV,
  getCV
} from '../controllers/candidateController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('candidate'));

router.get('/dashboard', getDashboard);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/cv/upload', upload.single('cv'), uploadCV);
router.get('/cv', getCV);

export default router;
