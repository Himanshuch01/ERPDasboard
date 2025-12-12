/**
 * Course Controller
 * Handles course CRUD operations
 */

import Course from '../models/Course.js';
import { sendSuccess, sendError, sendPaginatedResponse } from '../utils/responseHandler.js';

/**
 * Create Course
 * POST /api/v1/courses
 */
export const createCourse = async (req, res, next) => {
  try {
    const {
      courseCode,
      courseName,
      description,
      department,
      semester,
      credits,
      instructor,
      capacity,
      startDate,
      endDate,
    } = req.body;

    // Check if course code already exists
    const existingCourse = await Course.findOne({ courseCode });
    if (existingCourse) {
      return sendError(res, 400, 'Course with this code already exists');
    }

    const course = await Course.create({
      courseCode,
      courseName,
      description,
      department,
      semester,
      credits,
      instructor,
      capacity,
      startDate,
      endDate,
    });

    const populatedCourse = await course.populate('instructor', 'firstName lastName email');

    sendSuccess(res, 201, 'Course created successfully', populatedCourse);
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Courses
 * GET /api/v1/courses
 */
export const getAllCourses = async (req, res, next) => {
  try {
    const { department, semester, status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = parseInt(semester);
    if (status) filter.status = status;

    const skip = (page - 1) * limit;
    const courses = await Course.find(filter)
      .populate('instructor', 'firstName lastName email')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Course.countDocuments(filter);

    const pagination = {
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
    };

    sendPaginatedResponse(res, 200, 'Courses retrieved successfully', courses, pagination);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Single Course
 * GET /api/v1/courses/:id
 */
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'firstName lastName email')
      .populate('enrolledStudents', 'rollNumber firstName lastName');

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    sendSuccess(res, 200, 'Course retrieved successfully', course);
  } catch (error) {
    next(error);
  }
};

/**
 * Update Course
 * PUT /api/v1/courses/:id
 */
export const updateCourse = async (req, res, next) => {
  try {
    const { courseName, description, capacity, startDate, endDate, status } = req.body;

    let course = await Course.findById(req.params.id);
    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    if (courseName) course.courseName = courseName;
    if (description) course.description = description;
    if (capacity) course.capacity = capacity;
    if (startDate) course.startDate = startDate;
    if (endDate) course.endDate = endDate;
    if (status) course.status = status;

    course = await course.save();
    const populatedCourse = await Course.findById(course._id).populate(
      'instructor',
      'firstName lastName email'
    );

    sendSuccess(res, 200, 'Course updated successfully', populatedCourse);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Course
 * DELETE /api/v1/courses/:id
 */
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    sendSuccess(res, 200, 'Course deleted successfully', course);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Courses by Department
 * GET /api/v1/courses/department/:department
 */
export const getCoursesByDepartment = async (req, res, next) => {
  try {
    const { department } = req.params;
    const { semester } = req.query;

    let filter = { department };
    if (semester) filter.semester = parseInt(semester);

    const courses = await Course.find(filter).populate('instructor', 'firstName lastName email');

    sendSuccess(res, 200, 'Courses retrieved successfully', courses);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Course Enrollment Count
 * GET /api/v1/courses/:id/enrollment
 */
export const getCourseEnrollmentCount = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    const enrollmentCount = course.enrolledStudents.length;
    const availableSeats = course.capacity - enrollmentCount;

    sendSuccess(res, 200, 'Enrollment count retrieved', {
      courseCode: course.courseCode,
      courseName: course.courseName,
      capacity: course.capacity,
      enrolledCount: enrollmentCount,
      availableSeats,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCoursesByDepartment,
  getCourseEnrollmentCount,
};
