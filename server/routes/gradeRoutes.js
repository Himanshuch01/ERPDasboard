/**
 * Grade Routes
 * Handles grade entry and retrieval
 */

import express from 'express';
import {
  createGrade,
  getAllGrades,
  getStudentGrades,
  getCourseGrades,
  updateGrade,
  deleteGrade,
} from '../controllers/gradeController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.post('/', authorize('faculty'), createGrade);
router.get('/', authorize('admin', 'faculty'), getAllGrades);
router.get('/student/:studentId', getStudentGrades);
router.get('/course/:courseId', authorize('faculty'), getCourseGrades);
router.put('/:id', authorize('faculty'), updateGrade);
router.delete('/:id', authorize('faculty'), deleteGrade);

export default router;
