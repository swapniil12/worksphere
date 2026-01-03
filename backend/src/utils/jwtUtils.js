const jwt = require('jsonwebtoken');

/**
 * Generate JWT token
 * @param {Object} payload - User data to encode in token
 * @returns {String} JWT token
 */
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Verify JWT token
 * @param {String} token - JWT token to verify
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

/**
 * Generate verification token
 * @param {String} userId - User ID
 * @returns {String} Verification token
 */
const generateVerificationToken = (userId) => {
  return jwt.sign({ userId, purpose: 'email-verification' }, process.env.JWT_SECRET, {
    expiresIn: '24h',
  });
};

/**
 * Generate password reset token
 * @param {String} userId - User ID
 * @returns {String} Reset token
 */
const generateResetToken = (userId) => {
  return jwt.sign({ userId, purpose: 'password-reset' }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });
};

module.exports = {
  generateToken,
  verifyToken,
  generateVerificationToken,
  generateResetToken,
};
