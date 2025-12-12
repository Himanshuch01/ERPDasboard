/**
 * Student Dashboard Page
 * Main dashboard for student users
 */

import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Table from '../components/Table';
import { useAuth } from '../context/AuthContext';
import { studentAPI, courseAPI } from '../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // You need to create a student record first to get the ID
      // For now, this is a template
      // const response = await studentAPI.getDashboard(studentId);
      // setDashboardData(response.data.data);

      // Fetch courses
      const coursesResponse = await courseAPI.getAll({ limit: 10 });
      setCourses(coursesResponse.data.data || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: '1', path: '/student', label: 'Dashboard', icon: '📊' },
    { id: '2', path: '/student/courses', label: 'My Courses', icon: '📚' },
    { id: '3', path: '/student/attendance', label: 'Attendance', icon: '✓' },
    { id: '4', path: '/student/grades', label: 'Grades', icon: '📈' },
    { id: '5', path: '/student/profile', label: 'Profile', icon: '👤' },
  ];

  const courseColumns = [
    { key: 'courseCode', label: 'Course Code' },
    { key: 'courseName', label: 'Course Name' },
    { key: 'credits', label: 'Credits' },
    { key: 'instructor', label: 'Instructor' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={sidebarItems} />

      <main className="dashboard-content">
        <div className="dashboard-header">
          <h1>Welcome, {user?.firstName}! 👋</h1>
          <p>Your academic dashboard</p>
        </div>

        {dashboardData && (
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>Enrolled Courses</h3>
              <p className="stat-value">{dashboardData.enrolledCourses}</p>
            </div>
            <div className="stat-card">
              <h3>Current GPA</h3>
              <p className="stat-value">{dashboardData.currentGPA.toFixed(2)}</p>
            </div>
            <div className="stat-card">
              <h3>Total Credits</h3>
              <p className="stat-value">{dashboardData.totalCredits}</p>
            </div>
          </div>
        )}

        <div className="dashboard-section">
          <h2>Available Courses</h2>
          <Table columns={courseColumns} data={courses} loading={loading} />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
