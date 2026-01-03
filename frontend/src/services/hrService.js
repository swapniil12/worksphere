import axios from 'axios';

// Use relative path since Vite proxy is configured
const API_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==================== HR API ENDPOINTS ====================

export const hrAPI = {
  // Dashboard
  getDashboardStats: async () => {
    const response = await api.get('/hr/dashboard');
    return response.data;
  },

  // Employee Management
  getEmployees: async (params = {}) => {
    const response = await api.get('/hr/employees', { params });
    return response.data;
  },

  getEmployeeById: async (id) => {
    const response = await api.get(`/hr/employees/${id}`);
    return response.data;
  },

  updateEmployee: async (id, data) => {
    const response = await api.put(`/hr/employees/${id}`, data);
    return response.data;
  },

  createEmployee: async (employeeData) => {
    const response = await api.post('/hr/employees/create', employeeData);
    return response.data;
  },

  // Attendance
  getAttendanceRecords: async (params = {}) => {
    const response = await api.get('/hr/attendance', { params });
    return response.data;
  },

  // Leave Management
  getLeaveRequests: async (params = {}) => {
    const response = await api.get('/hr/leaves', { params });
    return response.data;
  },

  getLeaveById: async (id) => {
    const response = await api.get(`/hr/leaves/${id}`);
    return response.data;
  },

  approveLeave: async (id, comment = '') => {
    const response = await api.put(`/hr/leaves/${id}/approve`, { comment });
    return response.data;
  },

  rejectLeave: async (id, reason) => {
    const response = await api.put(`/hr/leaves/${id}/reject`, { reason });
    return response.data;
  },

  // Notifications
  getNotifications: async (unreadOnly = false) => {
    const response = await api.get('/hr/notifications', { params: { unreadOnly } });
    return response.data;
  },

  markNotificationRead: async (id) => {
    const response = await api.put(`/hr/notifications/${id}/read`);
    return response.data;
  },

  markAllNotificationsRead: async () => {
    const response = await api.put('/hr/notifications/read-all');
    return response.data;
  },
};

