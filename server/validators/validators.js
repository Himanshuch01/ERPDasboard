/**
 * Authentication Validators
 * Validates user registration and login data
 */

import { body, validationResult } from 'express-validator';

// Validation middleware wrapper
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors: errors.array(),
    });
  }
  next();
};

// Register validation
export const validateRegister = [
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['admin', 'faculty', 'student']).withMessage('Invalid role'),
];

// Login validation
export const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Student validation
export const validateStudent = [
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name is required'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name is required'),
  body('rollNumber').notEmpty().withMessage('Roll number is required'),
  body('department').isIn(['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE']).withMessage('Invalid department'),
  body('semester').isInt({ min: 1, max: 8 }).withMessage('Invalid semester'),
  body('batch').isInt().withMessage('Batch year is required'),
  body('parentName').trim().notEmpty().withMessage('Parent name is required'),
  body('parentPhone').matches(/^\d{10}$/).withMessage('Parent phone must be 10 digits'),
];

export default validate;
