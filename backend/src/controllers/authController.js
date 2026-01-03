const User = require('../models/User');
const { generateToken, generateVerificationToken } = require('../utils/jwtUtils');
const { sendSuccess, sendError } = require('../utils/responseHandler');

/**
 * @desc    Activate employee account (First-time sign up with HR-created credentials)
 * @route   POST /api/auth/signup
 * @access  Public (but validates existing Employee ID)
 */
const signup = async (req, res) => {
  try {
    const { employeeId, email, password, confirmPassword } = req.body;
    
    // Validation
    if (!employeeId || !email || !password || !confirmPassword) {
      return sendError(res, 400, 'All fields are required.');
    }
    
    // Check if passwords match
    if (password !== confirmPassword) {
      return sendError(res, 400, 'Passwords do not match.');
    }
    
    // Validate password strength
    if (password.length < 8) {
      return sendError(res, 400, 'Password must be at least 8 characters long.');
    }
    
    // Find user by Employee ID (must be created by HR first)
    const user = await User.findOne({ employeeId });
    
    if (!user) {
      return sendError(res, 400, 'Invalid Employee ID. Please contact HR if you believe this is an error.');
    }
    
    // Check if account is already activated
    if (user.isActivated) {
      return sendError(res, 400, 'Account already activated. Please use Sign In.');
    }
    
    // Verify email matches the one created by HR
    if (user.email.toLowerCase() !== email.toLowerCase()) {
      return sendError(res, 400, 'Email does not match Employee ID. Please use the email provided by HR.');
    }
    
    // Update user with new password and activate account
    user.password = password; // Will be hashed by pre-save hook
    user.isActivated = true;
    user.isTemporaryPassword = false;
    user.isFirstLogin = true; // They'll need to change password on first login
    user.emailVerified = true; // Auto-verify on activation
    
    await user.save();
    
    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      role: user.role,
      employeeId: user.employeeId,
    });
    
    return sendSuccess(res, 200, 'Account activated successfully. You can now sign in.', {
      user: {
        id: user._id,
        loginId: user.loginId,
        employeeId: user.employeeId,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
        isActivated: user.isActivated,
        emailVerified: user.emailVerified,
      },
      token,
    });
  } catch (error) {
    console.error('Account activation error:', error);
    return sendError(res, 500, 'Error activating account. Please try again.');
  }
};

/**
 * @desc    Login user with Login ID or Email
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res) => {
  try {
    const { email, password, loginId } = req.body;
    
    // Validation - must provide either email or loginId
    if ((!email && !loginId) || !password) {
      return sendError(res, 400, 'Login ID/Email and password are required.');
    }
    
    // Find user by email or loginId
    let user;
    if (loginId) {
      user = await User.findOne({ loginId });
    } else {
      user = await User.findOne({ email });
    }
    
    if (!user) {
      return sendError(res, 401, 'Invalid credentials.');
    }
    
    // Check if account is activated
    if (!user.isActivated) {
      return sendError(res, 403, 'Account not activated. Please activate your account using the link sent to your email.');
    }
    
    // Check if email is verified
    if (!user.emailVerified) {
      return sendError(res, 403, 'Email not verified. Please verify your email before logging in.');
    }
    
    // Check password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return sendError(res, 401, 'Invalid credentials.');
    }
    
    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      role: user.role,
      employeeId: user.employeeId,
    });
    
    // Update last login (optional)
    user.lastLogin = new Date();
    await user.save();
    
    return sendSuccess(res, 200, 'Login successful.', {
      user: {
        id: user._id,
        loginId: user.loginId,
        employeeId: user.employeeId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        companyName: user.companyName,
        emailVerified: user.emailVerified,
        isFirstLogin: user.isFirstLogin,
        isTemporaryPassword: user.isTemporaryPassword,
        isActivated: user.isActivated,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return sendError(res, 500, 'Error logging in. Please try again.');
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    
    if (!user) {
      return sendError(res, 404, 'User not found.');
    }
    
    return sendSuccess(res, 200, 'User profile retrieved.', { user });
  } catch (error) {
    console.error('Get profile error:', error);
    return sendError(res, 500, 'Error retrieving profile.');
  }
};

/**
 * @desc    Verify email
 * @route   POST /api/auth/verify-email
 * @access  Public
 */
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return sendError(res, 400, 'Verification token is required.');
    }
    
    // Find user with verification token
    const user = await User.findOne({ verificationToken: token });
    
    if (!user) {
      return sendError(res, 400, 'Invalid or expired verification token.');
    }
    
    // Mark email as verified
    user.emailVerified = true;
    user.verificationToken = undefined;
    await user.save();
    
    return sendSuccess(res, 200, 'Email verified successfully.', {
      user: {
        id: user._id,
        email: user.email,
        emailVerified: user.emailVerified,
      },
    });
  } catch (error) {
    console.error('Email verification error:', error);
    return sendError(res, 500, 'Error verifying email.');
  }
};

/**
 * @desc    Change password (after first login with temporary password)
 * @route   POST /api/auth/change-password
 * @access  Private
 */
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;
    
    // Validation
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return sendError(res, 400, 'All fields are required.');
    }
    
    if (newPassword !== confirmNewPassword) {
      return sendError(res, 400, 'New passwords do not match.');
    }
    
    if (newPassword.length < 8) {
      return sendError(res, 400, 'Password must be at least 8 characters long.');
    }
    
    // Find user
    const user = await User.findById(req.userId);
    
    if (!user) {
      return sendError(res, 404, 'User not found.');
    }
    
    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword);
    
    if (!isPasswordValid) {
      return sendError(res, 401, 'Current password is incorrect.');
    }
    
    // Update password and clear temporary password flag
    user.password = newPassword;
    user.isFirstLogin = false;
    user.isTemporaryPassword = false;
    await user.save();
    
    return sendSuccess(res, 200, 'Password changed successfully. You can now use your new password to login.');
  } catch (error) {
    console.error('Change password error:', error);
    return sendError(res, 500, 'Error changing password.');
  }
};

/**
 * @desc    Logout user (client-side token removal)
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = async (req, res) => {
  try {
    // In JWT-based auth, logout is handled on client side by removing token
    // This endpoint can be used for logging or clearing server-side sessions if needed
    
    return sendSuccess(res, 200, 'Logout successful.');
  } catch (error) {
    console.error('Logout error:', error);
    return sendError(res, 500, 'Error logging out.');
  }
};

module.exports = {
  signup,
  login,
  getMe,
  verifyEmail,
  changePassword,
  logout,
};
