/**
 * Admission Model
 * Represents student admission applications and status
 */

import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema(
  {
    applicantName: {
      type: String,
      required: [true, 'Applicant name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required'],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'],
    },
    qualifications: {
      board: String,
      yearOfPassing: Number,
      marks: Number,
      percentage: Number,
    },
    entranceExamScore: {
      type: Number,
      required: [true, 'Entrance exam score is required'],
    },
    parentName: {
      type: String,
      required: true,
    },
    parentPhone: {
      type: String,
      required: true,
    },
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    applicationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'waitlisted'],
      default: 'pending',
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    documents: [
      {
        documentType: String,
        documentUrl: String,
        uploadedAt: Date,
      },
    ],
    remarks: {
      type: String,
      default: '',
    },
    admittedStudent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
admissionSchema.index({ email: 1, applicationStatus: 1 });
admissionSchema.index({ department: 1 });

const Admission = mongoose.model('Admission', admissionSchema);

export default Admission;
