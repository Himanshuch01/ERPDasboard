/**
 * API Service Configuration
 * Handles all HTTP requests to backend
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==================== Authentication APIs ====================
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  changePassword: (data) => apiClient.post('/auth/change-password', data),
};

// ==================== Student APIs ====================
export const studentAPI = {
  create: (data) => apiClient.post('/students', data),
  getAll: (params) => apiClient.get('/students', { params }),
  getById: (id) => apiClient.get(`/students/${id}`),
  update: (id, data) => apiClient.put(`/students/${id}`, data),
  delete: (id) => apiClient.delete(`/students/${id}`),
  enrollCourse: (id, courseId) => apiClient.post(`/students/${id}/enroll/${courseId}`),
  getDashboard: (id) => apiClient.get(`/students/${id}/dashboard`),
};

// ==================== Course APIs ====================
export const courseAPI = {
  create: (data) => apiClient.post('/courses', data),
  getAll: (params) => apiClient.get('/courses', { params }),
  getById: (id) => apiClient.get(`/courses/${id}`),
  update: (id, data) => apiClient.put(`/courses/${id}`, data),
  delete: (id) => apiClient.delete(`/courses/${id}`),
  getByDepartment: (department, params) =>
    apiClient.get(`/courses/department/${department}`, { params }),
  getEnrollmentCount: (id) => apiClient.get(`/courses/${id}/enrollment`),
};

// ==================== Admission APIs ====================
export const admissionAPI = {
  apply: (data) => apiClient.post('/admissions', data),
  getAll: (params) => apiClient.get('/admissions', { params }),
  getById: (id) => apiClient.get(`/admissions/${id}`),
  updateStatus: (id, data) => apiClient.put(`/admissions/${id}`, data),
  delete: (id) => apiClient.delete(`/admissions/${id}`),
  getStats: () => apiClient.get('/admissions/stats/overview'),
};

// ==================== Attendance APIs ====================
export const attendanceAPI = {
  markAttendance: (data) => apiClient.post('/attendance', data),
  getAll: (params) => apiClient.get('/attendance', { params }),
  getStudentAttendance: (studentId, params) =>
    apiClient.get(`/attendance/student/${studentId}`, { params }),
  getCourseAttendance: (courseId) => apiClient.get(`/attendance/course/${courseId}`),
  update: (id, data) => apiClient.put(`/attendance/${id}`, data),
  delete: (id) => apiClient.delete(`/attendance/${id}`),
};

// ==================== Grade APIs ====================
export const gradeAPI = {
  create: (data) => apiClient.post('/grades', data),
  getAll: (params) => apiClient.get('/grades', { params }),
  getStudentGrades: (studentId) => apiClient.get(`/grades/student/${studentId}`),
  getCourseGrades: (courseId) => apiClient.get(`/grades/course/${courseId}`),
  update: (id, data) => apiClient.put(`/grades/${id}`, data),
  delete: (id) => apiClient.delete(`/grades/${id}`),
};

export default apiClient;
