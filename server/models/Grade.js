/**
 * Grade Model
 * Stores grades for students in courses
 */

import mongoose from 'mongoose';

const gradeSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    midtermMarks: {
      type: Number,
      min: 0,
      max: 30,
      default: 0,
    },
    finalExamMarks: {
      type: Number,
      min: 0,
      max: 50,
      default: 0,
    },
    assignmentMarks: {
      type: Number,
      min: 0,
      max: 20,
      default: 0,
    },
    totalMarks: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    gradePoint: {
      type: Number,
      min: 0,
      max: 4,
      default: 0,
    },
    letterGrade: {
      type: String,
      enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'],
      default: 'F',
    },
    remarks: {
      type: String,
      default: '',
    },
    gradeAssignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
gradeSchema.index({ course: 1, student: 1 });
gradeSchema.index({ student: 1 });

const Grade = mongoose.model('Grade', gradeSchema);

export default Grade;
