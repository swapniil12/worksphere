const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');
const Notification = require('../models/Notification');
const { sendSuccess, sendError } = require('../utils/responseHandler');

/**
 * @desc    Get employee profile (own data only)
 * @route   GET /api/employee/profile
 * @access  Private (Employee)
 */
const getProfile = async (req, res) => {
  try {
    console.log('Getting profile for user:', req.user.userId);
    const user = await User.findById(req.user.userId).select('-password');
    
    if (!user) {
      console.log('User not found:', req.user.userId);
      return sendError(res, 404, 'User not found');
    }
    
    console.log('Profile found:', user.email);
    return sendSuccess(res, 200, 'Profile retrieved successfully', { user });
  } catch (error) {
    console.error('Get profile error:', error);
    return sendError(res, 500, 'Error retrieving profile');
  }
};

/**
 * @desc    Update employee profile (limited fields only)
 * @route   PUT /api/employee/profile
 * @access  Private (Employee)
 */
const updateProfile = async (req, res) => {
  try {
    const { phone, about, skills, certifications, interests, profilePicture } = req.body;
    
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    
    // Only allow updating these specific fields
    if (phone !== undefined) user.phone = phone;
    if (about !== undefined) user.about = about;
    if (skills !== undefined) user.skills = skills;
    if (certifications !== undefined) user.certifications = certifications;
    if (interests !== undefined) user.interests = interests;
    if (profilePicture !== undefined) user.profilePicture = profilePicture;
    
    await user.save();
    
    return sendSuccess(res, 200, 'Profile updated successfully', { user });
  } catch (error) {
    console.error('Update profile error:', error);
    return sendError(res, 500, 'Error updating profile');
  }
};

/**
 * @desc    Get employee attendance (own data only)
 * @route   GET /api/employee/attendance
 * @access  Private (Employee)
 */
const getAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const query = { userId: req.user.userId };
    
    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59);
      query.date = { $gte: startDate, $lte: endDate };
    }
    
    const attendance = await Attendance.find(query).sort({ date: -1 });
    
    // Calculate summary
    const daysPresent = attendance.filter(a => a.status === 'Present').length;
    const leaveCount = attendance.filter(a => a.status === 'Leave').length;
    const totalWorkingDays = attendance.length;
    
    const summary = {
      daysPresent,
      leaveCount,
      totalWorkingDays,
    };
    
    return sendSuccess(res, 200, 'Attendance retrieved successfully', { 
      attendance,
      summary 
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    return sendError(res, 500, 'Error retrieving attendance');
  }
};

/**
 * @desc    Check-in (once per day)
 * @route   POST /api/employee/attendance/checkin
 * @access  Private (Employee)
 */
const checkIn = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check if already checked in today
    const existingAttendance = await Attendance.findOne({
      userId: req.user.userId,
      date: today,
    });
    
    if (existingAttendance && existingAttendance.checkIn) {
      return sendError(res, 400, 'Already checked in today');
    }
    
    const checkInTime = new Date();
    
    if (existingAttendance) {
      existingAttendance.checkIn = checkInTime;
      existingAttendance.status = 'Present';
      await existingAttendance.save();
      
      return sendSuccess(res, 200, 'Checked in successfully', { 
        attendance: existingAttendance 
      });
    } else {
      const attendance = await Attendance.create({
        userId: req.user.userId,
        date: today,
        checkIn: checkInTime,
        status: 'Present',
      });
      
      return sendSuccess(res, 201, 'Checked in successfully', { attendance });
    }
  } catch (error) {
    console.error('Check-in error:', error);
    return sendError(res, 500, 'Error checking in');
  }
};

/**
 * @desc    Check-out (once per day)
 * @route   POST /api/employee/attendance/checkout
 * @access  Private (Employee)
 */
const checkOut = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const attendance = await Attendance.findOne({
      userId: req.user.userId,
      date: today,
    });
    
    if (!attendance || !attendance.checkIn) {
      return sendError(res, 400, 'Please check in first');
    }
    
    if (attendance.checkOut) {
      return sendError(res, 400, 'Already checked out today');
    }
    
    const checkOutTime = new Date();
    attendance.checkOut = checkOutTime;
    
    // Calculate work hours
    const diffMs = checkOutTime - attendance.checkIn;
    const diffHours = diffMs / (1000 * 60 * 60);
    attendance.workHours = Math.round(diffHours * 100) / 100;
    
    // Calculate extra hours (assuming 8 hours is standard)
    if (diffHours > 8) {
      attendance.extraHours = Math.round((diffHours - 8) * 100) / 100;
    }
    
    await attendance.save();
    
    return sendSuccess(res, 200, 'Checked out successfully', { attendance });
  } catch (error) {
    console.error('Check-out error:', error);
    return sendError(res, 500, 'Error checking out');
  }
};

/**
 * @desc    Get employee leaves (own data only)
 * @route   GET /api/employee/leaves
 * @access  Private (Employee)
 */
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ userId: req.user.userId })
      .sort({ createdAt: -1 });
    
    // Get leave balances
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    
    const leaveBalance = {
      paidTimeOff: user.paidTimeOff || 15,
      sickLeave: user.sickLeave || 10,
      unpaidLeave: user.unpaidLeave || 0,
    };
    
    return sendSuccess(res, 200, 'Leaves retrieved successfully', { 
      leaves,
      leaveBalance,
      summary: {
        paidLeave: {
          total: 15,
          used: 15 - (user.paidTimeOff || 15),
          available: user.paidTimeOff || 15
        },
        sickLeave: {
          total: 10,
          used: 10 - (user.sickLeave || 10),
          available: user.sickLeave || 10
        },
        unpaidLeave: {
          total: 0,
          used: user.unpaidLeave || 0,
          available: 0
        }
      }
    });
  } catch (error) {
    console.error('Get leaves error:', error);
    return sendError(res, 500, 'Error retrieving leaves');
  }
};

/**
 * @desc    Apply for leave
 * @route   POST /api/employee/leaves
 * @access  Private (Employee)
 */
const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, numberOfDays, reason, attachment } = req.body;
    
    // Validation
    if (!leaveType || !startDate || !endDate || !numberOfDays || !reason) {
      return sendError(res, 400, 'All fields are required');
    }
    
    // Check leave balance
    const user = await User.findById(req.user.userId);
    
    if (leaveType === 'Paid Time Off' && user.paidTimeOff < numberOfDays) {
      return sendError(res, 400, 'Insufficient paid time off balance');
    }
    
    if (leaveType === 'Sick Leave' && user.sickLeave < numberOfDays) {
      return sendError(res, 400, 'Insufficient sick leave balance');
    }
    
    const leave = await Leave.create({
      userId: req.user.userId,
      leaveType,
      startDate,
      endDate,
      numberOfDays,
      reason,
      attachment,
      status: 'Pending',
    });
    
    // Notify all HR personnel
    const hrUsers = await User.find({ role: 'HR' });
    
    const notificationPromises = hrUsers.map(hrUser => 
      Notification.create({
        userId: hrUser._id,
        type: 'LEAVE_REQUEST',
        title: 'New Leave Request',
        message: `${user.name} (${user.employeeId}) has requested ${leaveType} from ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}`,
        relatedId: leave._id,
        relatedModel: 'Leave'
      })
    );
    
    await Promise.all(notificationPromises);
    
    return sendSuccess(res, 201, 'Leave request submitted successfully', { leave });
  } catch (error) {
    console.error('Apply leave error:', error);
    return sendError(res, 500, 'Error applying for leave');
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getAttendance,
  checkIn,
  checkOut,
  getLeaves,
  applyLeave,
};
