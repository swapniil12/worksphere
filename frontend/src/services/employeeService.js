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

// Employee API endpoints
export const employeeAPI = {
  // Profile
  getProfile: async () => {
    const response = await api.get('/employee/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/employee/profile', profileData);
    return response.data;
  },

  // Attendance
  getAttendance: async (month, year) => {
    const params = month && year ? { month, year } : {};
    const response = await api.get('/employee/attendance', { params });
    return response.data;
  },

  checkIn: async () => {
    const response = await api.post('/employee/attendance/checkin');
    return response.data;
  },

  checkOut: async () => {
    const response = await api.post('/employee/attendance/checkout');
    return response.data;
  },

  // Leaves
  getLeaves: async () => {
    const response = await api.get('/employee/leaves');
    return response.data;
  },

  applyLeave: async (leaveData) => {
    const response = await api.post('/employee/leaves', leaveData);
    return response.data;
  },
};

export default api;
