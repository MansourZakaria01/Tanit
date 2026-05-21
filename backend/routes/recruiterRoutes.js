import express from 'express';
import { getDashboard, getRankedCandidates } from '../controllers/recruiterController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('recruiter'));

router.get('/dashboard', getDashboard);
router.get('/candidates/:jobId', getRankedCandidates);

export default router;
