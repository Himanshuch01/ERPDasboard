/**
 * Student Model
 * Represents student information and academic details
 */

import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    rollNumber: {
      type: String,
      unique: true,
      required: [true, 'Roll number is required'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'],
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: 1,
      max: 8,
    },
    batch: {
      type: Number,
      required: [true, 'Batch year is required'],
    },
    admissionDate: {
      type: Date,
      required: [true, 'Admission date is required'],
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true,
    },
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    parentName: {
      type: String,
      required: true,
    },
    parentPhone: {
      type: String,
      required: true,
    },
    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
      },
    ],
    currentGPA: {
      type: Number,
      default: 0,
      min: 0,
      max: 4,
    },
    status: {
      type: String,
      enum: ['active', 'graduated', 'suspended', 'dropped'],
      default: 'active',
    },
    documents: [
      {
        documentType: String,
        documentUrl: String,
        uploadedAt: Date,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
studentSchema.index({ userId: 1, rollNumber: 1 });
studentSchema.index({ department: 1, semester: 1 });

const Student = mongoose.model('Student', studentSchema);

export default Student;
