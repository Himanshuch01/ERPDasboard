/**
 * Attendance Model
 * Tracks student attendance in courses
 */

import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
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
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'leave'],
      required: true,
    },
    remarks: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
attendanceSchema.index({ course: 1, student: 1, date: 1 });
attendanceSchema.index({ student: 1, course: 1 });

const Attendance = mongoose.model('Attendance', attendanceSchema);

export default Attendance;
