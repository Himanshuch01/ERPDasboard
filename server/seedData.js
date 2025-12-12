/**
 * Sample Data Setup Script
 * Populates database with test data
 * Run with: npm run seed
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Student from './models/Student.js';
import Course from './models/Course.js';
import Admission from './models/Admission.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    await Course.deleteMany({});
    await Admission.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create Admin User
    const adminUser = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@example.com',
      phone: '9876543210',
      password: 'admin123',
      role: 'admin',
    });
    console.log('✅ Created Admin User');

    // Create Faculty Users
    const faculty1 = await User.create({
      firstName: 'Dr.',
      lastName: 'Smith',
      email: 'smith@example.com',
      phone: '8765432109',
      password: 'faculty123',
      role: 'faculty',
    });

    const faculty2 = await User.create({
      firstName: 'Prof.',
      lastName: 'Johnson',
      email: 'johnson@example.com',
      phone: '7654321098',
      password: 'faculty123',
      role: 'faculty',
    });
    console.log('✅ Created Faculty Users');

    // Create Student Users
    const student1 = await User.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '6543210987',
      password: 'student123',
      role: 'student',
    });

    const student2 = await User.create({
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      phone: '5432109876',
      password: 'student123',
      role: 'student',
    });
    console.log('✅ Created Student Users');

    // Create Student Records
    const studentRec1 = await Student.create({
      userId: student1._id,
      rollNumber: 'STU001',
      department: 'CSE',
      semester: 3,
      batch: 2022,
      admissionDate: new Date('2022-08-01'),
      dateOfBirth: new Date('2003-05-15'),
      gender: 'Male',
      address: {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'USA',
      },
      parentName: 'Michael Doe',
      parentPhone: '6541230987',
    });

    const studentRec2 = await Student.create({
      userId: student2._id,
      rollNumber: 'STU002',
      department: 'CSE',
      semester: 3,
      batch: 2022,
      admissionDate: new Date('2022-08-01'),
      dateOfBirth: new Date('2003-07-20'),
      gender: 'Female',
      address: {
        street: '456 Oak Avenue',
        city: 'Boston',
        state: 'MA',
        postalCode: '02101',
        country: 'USA',
      },
      parentName: 'Robert Smith',
      parentPhone: '6549876543',
    });
    console.log('✅ Created Student Records');

    // Create Courses
    const course1 = await Course.create({
      courseCode: 'CS101',
      courseName: 'Data Structures',
      description: 'Introduction to data structures and algorithms',
      department: 'CSE',
      semester: 3,
      credits: 4,
      instructor: faculty1._id,
      capacity: 30,
      enrolledStudents: [studentRec1._id, studentRec2._id],
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-05-30'),
      status: 'active',
    });

    const course2 = await Course.create({
      courseCode: 'CS102',
      courseName: 'Database Management',
      description: 'SQL and database design',
      department: 'CSE',
      semester: 3,
      credits: 3,
      instructor: faculty2._id,
      capacity: 25,
      enrolledStudents: [studentRec1._id],
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-05-30'),
      status: 'active',
    });
    console.log('✅ Created Courses');

    // Create Admission Applications
    await Admission.create({
      applicantName: 'Alice Williams',
      email: 'alice@example.com',
      phone: '9988776655',
      dateOfBirth: new Date('2004-03-10'),
      gender: 'Female',
      department: 'CSE',
      qualifications: {
        board: 'State Board',
        yearOfPassing: 2022,
        marks: 580,
        percentage: 96.7,
      },
      entranceExamScore: 450,
      parentName: 'George Williams',
      parentPhone: '9988776600',
      address: {
        street: '789 Elm Street',
        city: 'Chicago',
        state: 'IL',
        postalCode: '60601',
        country: 'USA',
      },
      applicationStatus: 'pending',
    });

    await Admission.create({
      applicantName: 'Bob Brown',
      email: 'bob@example.com',
      phone: '8877665544',
      dateOfBirth: new Date('2004-06-15'),
      gender: 'Male',
      department: 'ECE',
      qualifications: {
        board: 'National Board',
        yearOfPassing: 2022,
        marks: 550,
        percentage: 91.7,
      },
      entranceExamScore: 420,
      parentName: 'James Brown',
      parentPhone: '8877665500',
      address: {
        street: '321 Pine Road',
        city: 'Houston',
        state: 'TX',
        postalCode: '77001',
        country: 'USA',
      },
      applicationStatus: 'approved',
      admittedStudent: studentRec1._id,
    });
    console.log('✅ Created Admission Records');

    console.log('\n🎉 Sample data seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin:   admin@example.com / admin123');
    console.log('   Faculty: smith@example.com / faculty123');
    console.log('   Student: john@example.com / student123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
