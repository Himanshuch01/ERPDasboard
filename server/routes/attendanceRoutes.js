/**
 * Attendance Routes
 * Handles attendance marking and retrieval
 */

import express from 'express';
import {
  markAttendance,
  getAttendance,
  getStudentAttendance,
  getCourseAttendance,
  updateAttendance,
  deleteAttendance,
} from '../controllers/attendanceController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.post('/', authorize('faculty'), markAttendance);
router.get('/', authorize('admin', 'faculty'), getAttendance);
router.get('/student/:studentId', getStudentAttendance);
router.get('/course/:courseId', authorize('faculty'), getCourseAttendance);
router.put('/:id', authorize('faculty'), updateAttendance);
router.delete('/:id', authorize('faculty'), deleteAttendance);

export default router;
