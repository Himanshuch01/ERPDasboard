/**
 * Student Routes
 * Handles student CRUD operations and enrollment
 */

import express from 'express';
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  enrollInCourse,
  getStudentDashboard,
} from '../controllers/studentController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validateStudent, validate } from '../validators/validators.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Admin and Faculty routes
router.post('/', authorize('admin'), validateStudent, validate, createStudent);
router.get('/', authorize('admin', 'faculty'), getAllStudents);
router.get('/:id', getStudentById);
router.put('/:id', authorize('admin'), validateStudent, validate, updateStudent);
router.delete('/:id', authorize('admin'), deleteStudent);

// Student enrollment
router.post('/:id/enroll/:courseId', authorize('admin', 'student'), enrollInCourse);

// Student dashboard
router.get('/:id/dashboard', getStudentDashboard);

export default router;
