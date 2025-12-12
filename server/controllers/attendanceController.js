/**
 * Attendance Controller
 * Handles attendance marking and retrieval
 */

import Attendance from '../models/Attendance.js';
import { sendSuccess, sendError, sendPaginatedResponse } from '../utils/responseHandler.js';

/**
 * Mark Attendance
 * POST /api/v1/attendance
 */
export const markAttendance = async (req, res, next) => {
  try {
    const { course, student, date, status, remarks } = req.body;

    // Check if attendance already marked for this date
    const existingAttendance = await Attendance.findOne({
      course,
      student,
      date: new Date(date).setHours(0, 0, 0, 0),
    });

    if (existingAttendance) {
      return sendError(res, 400, 'Attendance already marked for this date');
    }

    const attendance = await Attendance.create({
      course,
      student,
      date: new Date(date).setHours(0, 0, 0, 0),
      status,
      remarks,
    });

    const populatedAttendance = await attendance.populate([
      { path: 'course', select: 'courseCode courseName' },
      { path: 'student', select: 'rollNumber firstName lastName' },
    ]);

    sendSuccess(res, 201, 'Attendance marked successfully', populatedAttendance);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Attendance Records
 * GET /api/v1/attendance
 */
export const getAttendance = async (req, res, next) => {
  try {
    const { course, student, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (course) filter.course = course;
    if (student) filter.student = student;

    const skip = (page - 1) * limit;
    const attendanceRecords = await Attendance.find(filter)
      .populate('course', 'courseCode courseName')
      .populate('student', 'rollNumber firstName lastName')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Attendance.countDocuments(filter);

    const pagination = {
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
    };

    sendPaginatedResponse(res, 200, 'Attendance records retrieved', attendanceRecords, pagination);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Student Attendance
 * GET /api/v1/attendance/student/:studentId
 */
export const getStudentAttendance = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const { course } = req.query;

    let filter = { student: studentId };
    if (course) filter.course = course;

    const attendanceRecords = await Attendance.find(filter)
      .populate('course', 'courseCode courseName')
      .sort({ date: -1 });

    const totalClasses = attendanceRecords.length;
    const presentDays = attendanceRecords.filter((a) => a.status === 'present').length;
    const absentDays = attendanceRecords.filter((a) => a.status === 'absent').length;
    const leaveDays = attendanceRecords.filter((a) => a.status === 'leave').length;
    const attendancePercentage = totalClasses > 0 ? ((presentDays / totalClasses) * 100).toFixed(2) : 0;

    sendSuccess(res, 200, 'Student attendance retrieved', {
      attendanceRecords,
      summary: {
        totalClasses,
        presentDays,
        absentDays,
        leaveDays,
        attendancePercentage,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get Course Attendance
 * GET /api/v1/attendance/course/:courseId
 */
export const getCourseAttendance = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    const attendanceRecords = await Attendance.find({ course: courseId })
      .populate('student', 'rollNumber firstName lastName')
      .sort({ date: -1 });

    if (attendanceRecords.length === 0) {
      return sendError(res, 404, 'No attendance records found for this course');
    }

    // Calculate attendance percentage for each student
    const studentAttendance = [];
    const uniqueStudents = new Set(attendanceRecords.map((a) => a.student._id.toString()));

    for (const studentId of uniqueStudents) {
      const studentRecords = attendanceRecords.filter((a) => a.student._id.toString() === studentId);
      const presentDays = studentRecords.filter((a) => a.status === 'present').length;
      const attendancePercentage = ((presentDays / studentRecords.length) * 100).toFixed(2);

      studentAttendance.push({
        student: studentRecords[0].student,
        totalClasses: studentRecords.length,
        presentDays,
        attendancePercentage,
      });
    }

    sendSuccess(res, 200, 'Course attendance retrieved', {
      courseId,
      totalRecords: attendanceRecords.length,
      studentAttendance,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Attendance Record
 * PUT /api/v1/attendance/:id
 */
export const updateAttendance = async (req, res, next) => {
  try {
    const { status, remarks } = req.body;

    let attendance = await Attendance.findById(req.params.id);
    if (!attendance) {
      return sendError(res, 404, 'Attendance record not found');
    }

    if (status) attendance.status = status;
    if (remarks) attendance.remarks = remarks;

    attendance = await attendance.save();
    const populatedAttendance = await Attendance.findById(attendance._id).populate([
      { path: 'course', select: 'courseCode courseName' },
      { path: 'student', select: 'rollNumber firstName lastName' },
    ]);

    sendSuccess(res, 200, 'Attendance updated successfully', populatedAttendance);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Attendance Record
 * DELETE /api/v1/attendance/:id
 */
export const deleteAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!attendance) {
      return sendError(res, 404, 'Attendance record not found');
    }

    sendSuccess(res, 200, 'Attendance deleted successfully', attendance);
  } catch (error) {
    next(error);
  }
};

export default {
  markAttendance,
  getAttendance,
  getStudentAttendance,
  getCourseAttendance,
  updateAttendance,
  deleteAttendance,
};
