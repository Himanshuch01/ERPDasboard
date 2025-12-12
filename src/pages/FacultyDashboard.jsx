/**
 * Faculty Dashboard Page
 * Main dashboard for faculty users
 */

import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Table from '../components/Table';
import { useAuth } from '../context/AuthContext';
import { courseAPI, attendanceAPI, gradeAPI } from '../services/api';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [recentGrades, setRecentGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch courses where user is instructor
      // This would need backend filter for instructor courses
      const coursesResponse = await courseAPI.getAll({ limit: 5 });
      setCourses(coursesResponse.data.data || []);

      // Note: Fetch attendance and grades for their courses
      // This would need proper backend implementation
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: '1', path: '/faculty', label: 'Dashboard', icon: '📊' },
    { id: '2', path: '/faculty/courses', label: 'My Courses', icon: '📚' },
    { id: '3', path: '/faculty/attendance', label: 'Attendance', icon: '✓' },
    { id: '4', path: '/faculty/grades', label: 'Grades', icon: '📈' },
    { id: '5', path: '/faculty/students', label: 'Students', icon: '👨‍🎓' },
  ];

  const courseColumns = [
    { key: 'courseCode', label: 'Course Code' },
    { key: 'courseName', label: 'Course Name' },
    { key: 'department', label: 'Department' },
    { key: 'semester', label: 'Semester' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={sidebarItems} />

      <main className="dashboard-content">
        <div className="dashboard-header">
          <h1>Faculty Dashboard 📚</h1>
          <p>Welcome, {user?.firstName}!</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>My Courses</h3>
            <p className="stat-value">{courses.length}</p>
          </div>
          <div className="stat-card">
            <h3>Total Students</h3>
            <p className="stat-value">0</p>
          </div>
          <div className="stat-card">
            <h3>Pending Grades</h3>
            <p className="stat-value">0</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>My Courses</h2>
          <Table columns={courseColumns} data={courses} loading={loading} />
        </div>
      </main>
    </div>
  );
};

export default FacultyDashboard;
