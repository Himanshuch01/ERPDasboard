/**
 * Admission Routes
 * Handles admission applications and workflow
 */

import express from 'express';
import {
  createAdmissionApplication,
  getAllAdmissions,
  getAdmissionById,
  updateAdmissionStatus,
  deleteAdmission,
  getAdmissionStats,
} from '../controllers/admissionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Public route for applications
router.post('/', createAdmissionApplication);

// Protected routes
router.use(protect);
router.get('/', authorize('admin'), getAllAdmissions);
router.get('/stats/overview', authorize('admin'), getAdmissionStats);
router.get('/:id', authorize('admin'), getAdmissionById);
router.put('/:id', authorize('admin'), updateAdmissionStatus);
router.delete('/:id', authorize('admin'), deleteAdmission);

export default router;
