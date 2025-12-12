/**
 * Course Model
 * Represents courses offered by the university
 */

import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    courseCode: {
      type: String,
      unique: true,
      required: [true, 'Course code is required'],
      uppercase: true,
    },
    courseName: {
      type: String,
      required: [true, 'Course name is required'],
    },
    description: {
      type: String,
      default: '',
    },
    department: {
      type: String,
      required: true,
      enum: ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'],
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: 1,
      max: 8,
    },
    credits: {
      type: Number,
      required: [true, 'Credits are required'],
      min: 1,
      max: 4,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
      default: 30,
    },
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
      },
    ],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
courseSchema.index({ courseCode: 1, department: 1, semester: 1 });

const Course = mongoose.model('Course', courseSchema);

export default Course;
