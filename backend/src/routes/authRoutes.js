const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  getMe,
  verifyEmail,
  changePassword,
  logout,
} = require('../controllers/authController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

// Public routes
// Note: Signup is for account activation only (not public registration)
// HR creates accounts via /api/hr/employees/create, then employees activate here
router.post('/signup', signup); // Account activation for HR-created accounts
router.post('/login', login);
router.post('/verify-email', verifyEmail);

// Protected routes (require authentication)
router.get('/me', authenticate, getMe);
router.post('/change-password', authenticate, changePassword);
router.post('/logout', authenticate, logout);

module.exports = router;
