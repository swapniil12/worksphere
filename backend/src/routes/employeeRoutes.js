const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getAttendance,
  checkIn,
  checkOut,
  getLeaves,
  applyLeave,
} = require('../controllers/employeeController');
const { authenticate } = require('../middlewares/authMiddleware');

// All routes require authentication
router.use(authenticate);

// Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Attendance routes
router.get('/attendance', getAttendance);
router.post('/attendance/checkin', checkIn);
router.post('/attendance/checkout', checkOut);

// Leave routes
router.get('/leaves', getLeaves);
router.post('/leaves', applyLeave);

module.exports = router;
