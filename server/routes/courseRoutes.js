/**
 * Course Routes
 * Handles course CRUD operations and management
 */

import express from 'express';
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCoursesByDepartment,
  getCourseEnrollmentCount,
} from '../controllers/courseController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.get('/department/:department', getCoursesByDepartment);
router.get('/:id/enrollment', getCourseEnrollmentCount);

// Protected routes (Admin and Faculty)
router.use(protect);
router.post('/', authorize('admin'), createCourse);
router.put('/:id', authorize('admin'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);

export default router;
