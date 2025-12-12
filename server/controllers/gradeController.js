/**
 * Grade Controller
 * Handles grade entry and retrieval
 */

import Grade from '../models/Grade.js';
import { sendSuccess, sendError, sendPaginatedResponse } from '../utils/responseHandler.js';

/**
 * Create Grade
 * POST /api/v1/grades
 */
export const createGrade = async (req, res, next) => {
  try {
    const {
      course,
      student,
      midtermMarks,
      finalExamMarks,
      assignmentMarks,
      gradeAssignedBy,
    } = req.body;

    // Check if grade already exists for this student in this course
    const existingGrade = await Grade.findOne({ course, student });
    if (existingGrade) {
      return sendError(res, 400, 'Grade already exists for this student in this course');
    }

    // Calculate total marks
    const totalMarks = midtermMarks + finalExamMarks + assignmentMarks;

    // Calculate grade point and letter grade
    const { gradePoint, letterGrade } = calculateGradePointAndLetter(totalMarks);

    const grade = await Grade.create({
      course,
      student,
      midtermMarks,
      finalExamMarks,
      assignmentMarks,
      totalMarks,
      gradePoint,
      letterGrade,
      gradeAssignedBy,
    });

    const populatedGrade = await grade.populate([
      { path: 'course', select: 'courseCode courseName' },
      { path: 'student', select: 'rollNumber firstName lastName' },
      { path: 'gradeAssignedBy', select: 'firstName lastName' },
    ]);

    sendSuccess(res, 201, 'Grade created successfully', populatedGrade);
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Grades
 * GET /api/v1/grades
 */
export const getAllGrades = async (req, res, next) => {
  try {
    const { course, student, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (course) filter.course = course;
    if (student) filter.student = student;

    const skip = (page - 1) * limit;
    const grades = await Grade.find(filter)
      .populate('course', 'courseCode courseName')
      .populate('student', 'rollNumber firstName lastName')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Grade.countDocuments(filter);

    const pagination = {
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
    };

    sendPaginatedResponse(res, 200, 'Grades retrieved successfully', grades, pagination);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Student Grades
 * GET /api/v1/grades/student/:studentId
 */
export const getStudentGrades = async (req, res, next) => {
  try {
    const { studentId } = req.params;

    const grades = await Grade.find({ student: studentId })
      .populate('course', 'courseCode courseName credits')
      .populate('gradeAssignedBy', 'firstName lastName')
      .sort({ createdAt: -1 });

    if (grades.length === 0) {
      return sendError(res, 404, 'No grades found for this student');
    }

    // Calculate GPA
    let totalGradePoints = 0;
    let totalCredits = 0;

    const gradesWithCredits = await Promise.all(
      grades.map(async (grade) => {
        const course = await grade.populate('course');
        const credits = course.course.credits;
        totalGradePoints += grade.gradePoint * credits;
        totalCredits += credits;
        return { ...grade.toObject(), credits };
      })
    );

    const gpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : 0;

    sendSuccess(res, 200, 'Student grades retrieved', {
      grades: gradesWithCredits,
      summary: {
        totalCourses: grades.length,
        gpa,
        totalCredits,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get Course Grades
 * GET /api/v1/grades/course/:courseId
 */
export const getCourseGrades = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    const grades = await Grade.find({ course: courseId })
      .populate('student', 'rollNumber firstName lastName')
      .sort({ totalMarks: -1 });

    if (grades.length === 0) {
      return sendError(res, 404, 'No grades found for this course');
    }

    // Calculate class statistics
    const totalMarksArray = grades.map((g) => g.totalMarks);
    const averageMarks = (totalMarksArray.reduce((a, b) => a + b) / totalMarksArray.length).toFixed(2);
    const highestMarks = Math.max(...totalMarksArray);
    const lowestMarks = Math.min(...totalMarksArray);

    sendSuccess(res, 200, 'Course grades retrieved', {
      grades,
      statistics: {
        totalStudents: grades.length,
        averageMarks,
        highestMarks,
        lowestMarks,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update Grade
 * PUT /api/v1/grades/:id
 */
export const updateGrade = async (req, res, next) => {
  try {
    const { midtermMarks, finalExamMarks, assignmentMarks, remarks } = req.body;

    let grade = await Grade.findById(req.params.id);
    if (!grade) {
      return sendError(res, 404, 'Grade not found');
    }

    if (midtermMarks !== undefined) grade.midtermMarks = midtermMarks;
    if (finalExamMarks !== undefined) grade.finalExamMarks = finalExamMarks;
    if (assignmentMarks !== undefined) grade.assignmentMarks = assignmentMarks;
    if (remarks) grade.remarks = remarks;

    // Recalculate total marks and grade
    const totalMarks = grade.midtermMarks + grade.finalExamMarks + grade.assignmentMarks;
    grade.totalMarks = totalMarks;

    const { gradePoint, letterGrade } = calculateGradePointAndLetter(totalMarks);
    grade.gradePoint = gradePoint;
    grade.letterGrade = letterGrade;

    grade = await grade.save();

    const populatedGrade = await Grade.findById(grade._id).populate([
      { path: 'course', select: 'courseCode courseName' },
      { path: 'student', select: 'rollNumber firstName lastName' },
    ]);

    sendSuccess(res, 200, 'Grade updated successfully', populatedGrade);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Grade
 * DELETE /api/v1/grades/:id
 */
export const deleteGrade = async (req, res, next) => {
  try {
    const grade = await Grade.findByIdAndDelete(req.params.id);

    if (!grade) {
      return sendError(res, 404, 'Grade not found');
    }

    sendSuccess(res, 200, 'Grade deleted successfully', grade);
  } catch (error) {
    next(error);
  }
};

/**
 * Helper function to calculate grade point and letter grade
 */
const calculateGradePointAndLetter = (totalMarks) => {
  let gradePoint, letterGrade;

  if (totalMarks >= 90) {
    gradePoint = 4.0;
    letterGrade = 'A+';
  } else if (totalMarks >= 85) {
    gradePoint = 4.0;
    letterGrade = 'A';
  } else if (totalMarks >= 80) {
    gradePoint = 3.7;
    letterGrade = 'B+';
  } else if (totalMarks >= 75) {
    gradePoint = 3.3;
    letterGrade = 'B';
  } else if (totalMarks >= 70) {
    gradePoint = 3.0;
    letterGrade = 'C+';
  } else if (totalMarks >= 65) {
    gradePoint = 2.7;
    letterGrade = 'C';
  } else if (totalMarks >= 60) {
    gradePoint = 2.0;
    letterGrade = 'D+';
  } else if (totalMarks >= 55) {
    gradePoint = 1.7;
    letterGrade = 'D';
  } else {
    gradePoint = 0;
    letterGrade = 'F';
  }

  return { gradePoint, letterGrade };
};

export default {
  createGrade,
  getAllGrades,
  getStudentGrades,
  getCourseGrades,
  updateGrade,
  deleteGrade,
};
