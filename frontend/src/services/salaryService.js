import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance with interceptors
const salaryAPI = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
salaryAPI.interceptors.request.use(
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

// Handle responses
salaryAPI.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Salary API methods
export const salaryService = {
  // Create salary record (ADMIN only)
  createSalary: (data) => {
    return salaryAPI.post('/salary', data);
  },

  // Get salary by employee ID
  getSalaryByEmployeeId: (employeeId) => {
    return salaryAPI.get(`/salary/${employeeId}`);
  },

  // Update salary (ADMIN only)
  updateSalary: (employeeId, data) => {
    return salaryAPI.put(`/salary/${employeeId}`, data);
  },

  // Update monthly wage (ADMIN only)
  updateMonthlyWage: (employeeId, monthlyWage) => {
    return salaryAPI.patch(`/salary/${employeeId}/wage`, { monthlyWage });
  },

  // Update salary components (ADMIN only)
  updateComponents: (employeeId, components) => {
    return salaryAPI.patch(`/salary/${employeeId}/components`, { components });
  },

  // Update deductions (ADMIN only)
  updateDeductions: (employeeId, deductions) => {
    return salaryAPI.patch(`/salary/${employeeId}/deductions`, { deductions });
  },

  // Delete salary record (ADMIN only)
  deleteSalary: (employeeId) => {
    return salaryAPI.delete(`/salary/${employeeId}`);
  },

  // Check if salary exists (metadata only - HR can use)
  checkSalaryExists: (employeeId) => {
    return salaryAPI.get(`/salary/${employeeId}/exists`);
  },
};

export default salaryService;
