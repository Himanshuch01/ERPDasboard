/**
 * Student Controller
 * Handles student CRUD operations
 */

import Student from '../models/Student.js';
import User from '../models/User.js';
import { sendSuccess, sendError, sendPaginatedResponse } from '../utils/responseHandler.js';

/**
 * Create Student
 * POST /api/v1/students
 */
export const createStudent = async (req, res, next) => {
  try {
    const {
      userId,
      rollNumber,
      department,
      semester,
      batch,
      admissionDate,
      dateOfBirth,
      gender,
      address,
      parentName,
      parentPhone,
    } = req.body;

    // Check if roll number already exists
    const existingStudent = await Student.findOne({ rollNumber });
    if (existingStudent) {
      return sendError(res, 400, 'Student with this roll number already exists');
    }

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    const student = await Student.create({
      userId,
      rollNumber,
      department,
      semester,
      batch,
      admissionDate,
      dateOfBirth,
      gender,
      address,
      parentName,
      parentPhone,
    });

    const populatedStudent = await student.populate('userId');

    sendSuccess(res, 201, 'Student created successfully', populatedStudent);
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Students
 * GET /api/v1/students
 */
export const getAllStudents = async (req, res, next) => {
  try {
    const { department, semester, status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = parseInt(semester);
    if (status) filter.status = status;

    const skip = (page - 1) * limit;
    const students = await Student.find(filter)
      .populate('userId', 'firstName lastName email phone')
      .populate('enrolledCourses', 'courseCode courseName')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Student.countDocuments(filter);

    const pagination = {
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
    };

    sendPaginatedResponse(res, 200, 'Students retrieved successfully', students, pagination);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Single Student
 * GET /api/v1/students/:id
 */
export const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('userId', 'firstName lastName email phone')
      .populate('enrolledCourses', 'courseCode courseName credits');

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    sendSuccess(res, 200, 'Student retrieved successfully', student);
  } catch (error) {
    next(error);
  }
};

/**
 * Update Student
 * PUT /api/v1/students/:id
 */
export const updateStudent = async (req, res, next) => {
  try {
    const {
      department,
      semester,
      batch,
      gender,
      address,
      parentName,
      parentPhone,
      status,
      currentGPA,
    } = req.body;

    let student = await Student.findById(req.params.id);
    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    if (department) student.department = department;
    if (semester) student.semester = semester;
    if (batch) student.batch = batch;
    if (gender) student.gender = gender;
    if (address) student.address = { ...student.address, ...address };
    if (parentName) student.parentName = parentName;
    if (parentPhone) student.parentPhone = parentPhone;
    if (status) student.status = status;
    if (currentGPA !== undefined) student.currentGPA = currentGPA;

    student = await student.save();
    const populatedStudent = await Student.findById(student._id).populate(
      'userId',
      'firstName lastName email phone'
    );

    sendSuccess(res, 200, 'Student updated successfully', populatedStudent);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Student
 * DELETE /api/v1/students/:id
 */
export const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    // Optionally delete associated user
    // await User.findByIdAndDelete(student.userId);

    sendSuccess(res, 200, 'Student deleted successfully', student);
  } catch (error) {
    next(error);
  }
};

/**
 * Enroll Student in Course
 * POST /api/v1/students/:id/enroll/:courseId
 */
export const enrollInCourse = async (req, res, next) => {
  try {
    const { id, courseId } = req.params;

    const student = await Student.findById(id);
    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    if (student.enrolledCourses.includes(courseId)) {
      return sendError(res, 400, 'Student already enrolled in this course');
    }

    student.enrolledCourses.push(courseId);
    await student.save();

    const updatedStudent = await Student.findById(id).populate('enrolledCourses');

    sendSuccess(res, 200, 'Student enrolled in course successfully', updatedStudent);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Student Dashboard Data
 * GET /api/v1/students/:id/dashboard
 */
export const getStudentDashboard = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id).populate(
      'enrolledCourses',
      'courseCode courseName credits'
    );

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    // Can add more dashboard-specific data here
    sendSuccess(res, 200, 'Student dashboard data retrieved', {
      student,
      enrolledCourses: student.enrolledCourses.length,
      currentGPA: student.currentGPA,
      totalCredits: student.enrolledCourses.length * 3, // Assuming 3 credits per course
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  enrollInCourse,
  getStudentDashboard,
};
