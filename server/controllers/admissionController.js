/**
 * Admission Controller
 * Handles admission workflow and applications
 */

import Admission from '../models/Admission.js';
import Student from '../models/Student.js';
import User from '../models/User.js';
import { sendSuccess, sendError, sendPaginatedResponse } from '../utils/responseHandler.js';

/**
 * Create Admission Application
 * POST /api/v1/admissions
 */
export const createAdmissionApplication = async (req, res, next) => {
  try {
    const {
      applicantName,
      email,
      phone,
      dateOfBirth,
      gender,
      department,
      qualifications,
      entranceExamScore,
      parentName,
      parentPhone,
      address,
      documents,
    } = req.body;

    // Check if applicant already applied
    const existingApplication = await Admission.findOne({ email });
    if (existingApplication) {
      return sendError(res, 400, 'Application already exists for this email');
    }

    const admission = await Admission.create({
      applicantName,
      email,
      phone,
      dateOfBirth,
      gender,
      department,
      qualifications,
      entranceExamScore,
      parentName,
      parentPhone,
      address,
      documents: documents || [],
    });

    sendSuccess(res, 201, 'Admission application created successfully', admission);
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Admission Applications
 * GET /api/v1/admissions
 */
export const getAllAdmissions = async (req, res, next) => {
  try {
    const { department, applicationStatus, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (department) filter.department = department;
    if (applicationStatus) filter.applicationStatus = applicationStatus;

    const skip = (page - 1) * limit;
    const admissions = await Admission.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Admission.countDocuments(filter);

    const pagination = {
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
    };

    sendPaginatedResponse(res, 200, 'Admissions retrieved successfully', admissions, pagination);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Single Admission Application
 * GET /api/v1/admissions/:id
 */
export const getAdmissionById = async (req, res, next) => {
  try {
    const admission = await Admission.findById(req.params.id).populate(
      'admittedStudent',
      'rollNumber firstName lastName'
    );

    if (!admission) {
      return sendError(res, 404, 'Admission application not found');
    }

    sendSuccess(res, 200, 'Admission application retrieved successfully', admission);
  } catch (error) {
    next(error);
  }
};

/**
 * Update Admission Application Status
 * PUT /api/v1/admissions/:id
 */
export const updateAdmissionStatus = async (req, res, next) => {
  try {
    const { applicationStatus, remarks } = req.body;

    let admission = await Admission.findById(req.params.id);
    if (!admission) {
      return sendError(res, 404, 'Admission application not found');
    }

    admission.applicationStatus = applicationStatus || admission.applicationStatus;
    admission.remarks = remarks || admission.remarks;

    // If approved, create student account
    if (applicationStatus === 'approved' && !admission.admittedStudent) {
      // Create user account
      const user = await User.create({
        firstName: admission.applicantName.split(' ')[0],
        lastName: admission.applicantName.split(' ').slice(1).join(' '),
        email: admission.email,
        phone: admission.phone,
        password: Math.random().toString(36).slice(-8), // Temporary password
        role: 'student',
      });

      // Create student record
      const student = await Student.create({
        userId: user._id,
        rollNumber: `STU-${Date.now()}`,
        department: admission.department,
        semester: 1,
        batch: new Date().getFullYear(),
        admissionDate: new Date(),
        dateOfBirth: admission.dateOfBirth,
        gender: admission.gender,
        address: admission.address,
        parentName: admission.parentName,
        parentPhone: admission.parentPhone,
      });

      admission.admittedStudent = student._id;
    }

    admission = await admission.save();

    sendSuccess(res, 200, 'Admission status updated successfully', admission);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Admission Application
 * DELETE /api/v1/admissions/:id
 */
export const deleteAdmission = async (req, res, next) => {
  try {
    const admission = await Admission.findByIdAndDelete(req.params.id);

    if (!admission) {
      return sendError(res, 404, 'Admission application not found');
    }

    sendSuccess(res, 200, 'Admission application deleted successfully', admission);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Admission Statistics
 * GET /api/v1/admissions/stats/overview
 */
export const getAdmissionStats = async (req, res, next) => {
  try {
    const totalApplications = await Admission.countDocuments();
    const approvedCount = await Admission.countDocuments({ applicationStatus: 'approved' });
    const rejectedCount = await Admission.countDocuments({ applicationStatus: 'rejected' });
    const pendingCount = await Admission.countDocuments({ applicationStatus: 'pending' });
    const waitlistedCount = await Admission.countDocuments({ applicationStatus: 'waitlisted' });

    const statsByDepartment = await Admission.aggregate([
      {
        $group: {
          _id: '$department',
          total: { $sum: 1 },
          approved: {
            $sum: { $cond: [{ $eq: ['$applicationStatus', 'approved'] }, 1, 0] },
          },
        },
      },
    ]);

    sendSuccess(res, 200, 'Admission statistics retrieved', {
      totalApplications,
      approvedCount,
      rejectedCount,
      pendingCount,
      waitlistedCount,
      approvalPercentage: ((approvedCount / totalApplications) * 100).toFixed(2),
      statsByDepartment,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createAdmissionApplication,
  getAllAdmissions,
  getAdmissionById,
  updateAdmissionStatus,
  deleteAdmission,
  getAdmissionStats,
};
