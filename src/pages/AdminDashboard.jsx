/**
 * Admin Dashboard Page
 * Main dashboard for admin users
 */

import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Table from '../components/Table';
import { useAuth } from '../context/AuthContext';
import { studentAPI, courseAPI, admissionAPI } from '../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalStudents: 0, totalCourses: 0, totalAdmissions: 0 });
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentAdmissions, setRecentAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch students
      const studentsResponse = await studentAPI.getAll({ limit: 5 });
      setRecentStudents(studentsResponse.data.data || []);
      setStats((prev) => ({ ...prev, totalStudents: studentsResponse.data.pagination?.total || 0 }));

      // Fetch courses
      const coursesResponse = await courseAPI.getAll({ limit: 5 });
      setStats((prev) => ({ ...prev, totalCourses: coursesResponse.data.pagination?.total || 0 }));

      // Fetch admissions
      const admissionsResponse = await admissionAPI.getAll({ limit: 5 });
      setRecentAdmissions(admissionsResponse.data.data || []);
      setStats((prev) => ({
        ...prev,
        totalAdmissions: admissionsResponse.data.pagination?.total || 0,
      }));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: '1', path: '/admin', label: 'Dashboard', icon: '📊' },
    { id: '2', path: '/admin/students', label: 'Students', icon: '👨‍🎓' },
    { id: '3', path: '/admin/courses', label: 'Courses', icon: '📚' },
    { id: '4', path: '/admin/admissions', label: 'Admissions', icon: '📝' },
    { id: '5', path: '/admin/faculty', label: 'Faculty', icon: '👨‍🏫' },
  ];

  const studentColumns = [
    { key: 'rollNumber', label: 'Roll Number' },
    { key: 'userId', label: 'Name' },
    { key: 'department', label: 'Department' },
    { key: 'semester', label: 'Semester' },
  ];

  const admissionColumns = [
    { key: 'applicantName', label: 'Applicant Name' },
    { key: 'email', label: 'Email' },
    { key: 'department', label: 'Department' },
    { key: 'applicationStatus', label: 'Status' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={sidebarItems} />

      <main className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard 📊</h1>
          <p>Welcome, {user?.firstName}!</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <p className="stat-value">{stats.totalStudents}</p>
          </div>
          <div className="stat-card">
            <h3>Active Courses</h3>
            <p className="stat-value">{stats.totalCourses}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Admissions</h3>
            <p className="stat-value">{stats.totalAdmissions}</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Recent Students</h2>
          <Table columns={studentColumns} data={recentStudents} loading={loading} />
        </div>

        <div className="dashboard-section">
          <h2>Recent Admissions</h2>
          <Table columns={admissionColumns} data={recentAdmissions} loading={loading} />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
