const { sendError } = require('../utils/responseHandler');

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(error => ({
      field: error.path,
      message: error.message,
    }));
    return sendError(res, 400, 'Validation failed', errors);
  }
  
  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return sendError(res, 400, `${field} already exists.`);
  }
  
  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    return sendError(res, 400, 'Invalid ID format.');
  }
  
  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 401, 'Invalid token.');
  }
  
  if (err.name === 'TokenExpiredError') {
    return sendError(res, 401, 'Token expired.');
  }
  
  // Default error
  return sendError(
    res, 
    err.statusCode || 500, 
    err.message || 'Internal server error.'
  );
};

module.exports = errorHandler;
