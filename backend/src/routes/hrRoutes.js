const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const hrController = require('../controllers/hrController');

// All routes require authentication and HR role
router.use(authenticate);
router.use(authorize('HR'));

// ==================== DASHBOARD ====================
router.get('/dashboard', hrController.getDashboardStats);

// ==================== EMPLOYEE MANAGEMENT ====================
router.post('/employees/create', hrController.createEmployee);
router.get('/employees', hrController.getEmployees);
router.get('/employees/:id', hrController.getEmployeeById);
router.put('/employees/:id', hrController.updateEmployee);

// Explicitly reject salary access
router.get('/employees/:id/salary', hrController.getSalaryInfo);

// ==================== ATTENDANCE ====================
router.get('/attendance', hrController.getAttendanceRecords);

// ==================== LEAVE MANAGEMENT ====================
router.get('/leaves', hrController.getLeaveRequests);
router.get('/leaves/:id', hrController.getLeaveById);
router.put('/leaves/:id/approve', hrController.approveLeave);
router.put('/leaves/:id/reject', hrController.rejectLeave);

// ==================== NOTIFICATIONS ====================
router.get('/notifications', hrController.getNotifications);
router.put('/notifications/:id/read', hrController.markNotificationRead);
router.put('/notifications/read-all', hrController.markAllNotificationsRead);

module.exports = router;
