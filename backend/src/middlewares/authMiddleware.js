const { verifyToken } = require('../utils/jwtUtils');
const { sendError } = require('../utils/responseHandler');
const User = require('../models/User');

/**
 * Middleware to verify JWT token and authenticate user
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 401, 'Access denied. No token provided.');
    }
    
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    // Verify token
    const decoded = verifyToken(token);
    
    // Find user
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return sendError(res, 401, 'Invalid token. User not found.');
    }
    
    // Attach user to request object
    req.user = {
      userId: decoded.userId,
      role: decoded.role,
      ...user.toObject()
    };
    
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return sendError(res, 401, 'Invalid or expired token.');
  }
};

/**
 * Middleware to authorize user based on roles
 * @param  {...String} allowedRoles - Roles allowed to access the route
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, 401, 'Authentication required.');
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return sendError(
        res, 
        403, 
        `Access denied. Only ${allowedRoles.join(', ')} can access this resource.`
      );
    }
    
    next();
  };
};

/**
 * Middleware to check if email is verified
 */
const requireEmailVerification = (req, res, next) => {
  if (!req.user) {
    return sendError(res, 401, 'Authentication required.');
  }
  
  if (!req.user.emailVerified) {
    return sendError(
      res, 
      403, 
      'Email verification required. Please verify your email to continue.'
    );
  }
  
  next();
};

module.exports = {
  authenticate,
  authorize,
  requireEmailVerification,
};
