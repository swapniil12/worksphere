const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');
const Notification = require('../models/Notification');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { sendWelcomeEmail } = require('../utils/emailService');

// ==================== HR DASHBOARD ====================

/**
 * @desc    Get HR dashboard statistics and employee status
 * @route   GET /api/hr/dashboard
 * @access  Private (HR)
 */
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get all employees (excluding HR and Admin)
    const allEmployees = await User.find({ 
      role: 'Employee' 
    }).select('name email employeeId department jobTitle');

    const totalEmployees = allEmployees.length;

    // Get today's attendance records
    const todayAttendance = await Attendance.find({
      date: { $gte: today, $lt: tomorrow }
    }).populate('userId', 'name email employeeId department jobTitle');

    // Get approved leaves for today
    const leavesToday = await Leave.find({
      status: 'Approved',
      startDate: { $lte: today },
      endDate: { $gte: today }
    }).populate('userId', 'name email employeeId department jobTitle');

    // Create a map of employee statuses
    const employeeStatusMap = new Map();
    
    // Mark employees who are on leave
    leavesToday.forEach(leave => {
      if (leave.userId) {
        employeeStatusMap.set(leave.userId._id.toString(), {
          status: 'On Leave',
          checkInTime: null,
          employee: leave.userId
        });
      }
    });

    // Mark employees who checked in today
    todayAttendance.forEach(attendance => {
      const userId = attendance.userId._id.toString();
      if (!employeeStatusMap.has(userId)) {
        employeeStatusMap.set(userId, {
          status: attendance.status === 'Present' ? 'Present' : 'Absent',
          checkInTime: attendance.checkIn,
          employee: attendance.userId
        });
      }
    });

    // Mark remaining employees as Absent
    allEmployees.forEach(employee => {
      const userId = employee._id.toString();
      if (!employeeStatusMap.has(userId)) {
        employeeStatusMap.set(userId, {
          status: 'Absent',
          checkInTime: null,
          employee: employee
        });
      }
    });

    // Calculate statistics
    let presentCount = 0;
    let onLeaveCount = 0;
    let absentCount = 0;

    const employeeCards = [];

    employeeStatusMap.forEach(({ status, checkInTime, employee }) => {
      if (status === 'Present') presentCount++;
      else if (status === 'On Leave') onLeaveCount++;
      else if (status === 'Absent') absentCount++;

      employeeCards.push({
        _id: employee._id,
        name: employee.name,
        employeeId: employee.employeeId,
        department: employee.department,
        jobTitle: employee.jobTitle,
        status: status,
        checkInTime: checkInTime
      });
    });

    return sendSuccess(res, 200, 'Dashboard statistics retrieved successfully', {
      statistics: {
        totalEmployees,
        presentToday: presentCount,
        onLeave: onLeaveCount,
        absent: absentCount
      },
      employees: employeeCards
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return sendError(res, 500, 'Error retrieving dashboard statistics');
  }
};

// ==================== EMPLOYEE MANAGEMENT ====================

/**
 * @desc    Get all employees (paginated with search)
 * @route   GET /api/hr/employees
 * @access  Private (HR)
 */
const getEmployees = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', department = '' } = req.query;
    
    const query = { role: 'Employee' };
    
    // Search by name, employee ID, or email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by department
    if (department && department !== 'All') {
      query.department = department;
    }
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const employees = await User.find(query)
      .select('-password -verificationToken -resetPasswordToken -resetPasswordExpires -salaryInfo')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });
    
    const total = await User.countDocuments(query);
    
    return sendSuccess(res, 200, 'Employees retrieved successfully', {
      employees,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get employees error:', error);
    return sendError(res, 500, 'Error retrieving employees');
  }
};

/**
 * @desc    Get single employee details (HR view - no salary)
 * @route   GET /api/hr/employees/:id
 * @access  Private (HR)
 */
const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const employee = await User.findOne({ _id: id, role: 'Employee' })
      .select('-password -verificationToken -resetPasswordToken -resetPasswordExpires -salaryInfo');
    
    if (!employee) {
      return sendError(res, 404, 'Employee not found');
    }
    
    return sendSuccess(res, 200, 'Employee retrieved successfully', { employee });
  } catch (error) {
    console.error('Get employee by ID error:', error);
    return sendError(res, 500, 'Error retrieving employee');
  }
};

/**
 * @desc    Update employee profile (HR can edit non-sensitive fields)
 * @route   PUT /api/hr/employees/:id
 * @access  Private (HR)
 */
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    
    const employee = await User.findOne({ _id: id, role: 'Employee' });
    
    if (!employee) {
      return sendError(res, 404, 'Employee not found');
    }
    
    // HR can update these fields only
    const allowedFields = [
      'phone', 'department', 'jobTitle', 'manager', 'location',
      'about', 'skills', 'certifications', 'interests',
      'dateOfBirth', 'address', 'nationality', 'gender', 'maritalStatus',
      'personalEmail', 'dateOfJoining', 'bankDetails'
    ];
    
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        employee[field] = req.body[field];
      }
    });
    
    await employee.save();
    
    // Create notification for employee
    await Notification.create({
      userId: employee._id,
      type: 'PROFILE_UPDATE',
      title: 'Profile Updated',
      message: `Your profile has been updated by HR.`,
      relatedId: employee._id,
      relatedModel: 'User'
    });
    
    return sendSuccess(res, 200, 'Employee updated successfully', { 
      employee: employee.toJSON()
    });
  } catch (error) {
    console.error('Update employee error:', error);
    return sendError(res, 500, 'Error updating employee');
  }
};

/**
 * @desc    Prevent HR from accessing salary information
 * @route   GET /api/hr/employees/:id/salary
 * @access  Private (HR) - Rejected
 */
const getSalaryInfo = async (req, res) => {
  return sendError(res, 403, 'HR personnel are not authorized to view salary information');
};

// ==================== ATTENDANCE MANAGEMENT ====================

/**
 * @desc    Get attendance records (HR read-only)
 * @route   GET /api/hr/attendance
 * @access  Private (HR)
 */
const getAttendanceRecords = async (req, res) => {
  try {
    const { date, employeeId, startDate, endDate } = req.query;
    
    let query = {};
    
    if (date) {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(targetDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: targetDate, $lt: nextDay };
    } else if (startDate && endDate) {
      query.date = { 
        $gte: new Date(startDate), 
        $lte: new Date(endDate) 
      };
    } else {
      // Default to today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      query.date = { $gte: today, $lt: tomorrow };
    }
    
    if (employeeId) {
      const employee = await User.findOne({ employeeId: employeeId });
      if (employee) {
        query.userId = employee._id;
      }
    }
    
    const attendance = await Attendance.find(query)
      .populate('userId', 'name employeeId department jobTitle email')
      .sort({ date: -1, checkIn: -1 });
    
    return sendSuccess(res, 200, 'Attendance records retrieved successfully', { 
      attendance,
      date: date || new Date().toISOString().split('T')[0]
    });
  } catch (error) {
    console.error('Get attendance records error:', error);
    return sendError(res, 500, 'Error retrieving attendance records');
  }
};

// ==================== LEAVE MANAGEMENT ====================

/**
 * @desc    Get all leave requests
 * @route   GET /api/hr/leaves
 * @access  Private (HR)
 */
const getLeaveRequests = async (req, res) => {
  try {
    const { status, employeeId } = req.query;
    
    const query = {};
    
    if (status && status !== 'All') {
      query.status = status;
    }
    
    if (employeeId) {
      const employee = await User.findOne({ employeeId: employeeId });
      if (employee) {
        query.userId = employee._id;
      }
    }
    
    const leaves = await Leave.find(query)
      .populate('userId', 'name employeeId department email jobTitle')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });
    
    return sendSuccess(res, 200, 'Leave requests retrieved successfully', { leaves });
  } catch (error) {
    console.error('Get leave requests error:', error);
    return sendError(res, 500, 'Error retrieving leave requests');
  }
};

/**
 * @desc    Get single leave request details
 * @route   GET /api/hr/leaves/:id
 * @access  Private (HR)
 */
const getLeaveById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const leave = await Leave.findById(id)
      .populate('userId', 'name employeeId department email jobTitle paidTimeOff sickLeave unpaidLeave')
      .populate('approvedBy', 'name email');
    
    if (!leave) {
      return sendError(res, 404, 'Leave request not found');
    }
    
    return sendSuccess(res, 200, 'Leave request retrieved successfully', { leave });
  } catch (error) {
    console.error('Get leave by ID error:', error);
    return sendError(res, 500, 'Error retrieving leave request');
  }
};

/**
 * @desc    Approve leave request
 * @route   PUT /api/hr/leaves/:id/approve
 * @access  Private (HR)
 */
const approveLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment } = req.body;
    
    const leave = await Leave.findById(id).populate('userId');
    
    if (!leave) {
      return sendError(res, 404, 'Leave request not found');
    }
    
    if (leave.status !== 'Pending') {
      return sendError(res, 400, `Leave request is already ${leave.status.toLowerCase()}`);
    }
    
    // Check if employee has sufficient leave balance
    const employee = leave.userId;
    let hasBalance = true;
    
    if (leave.leaveType === 'Paid Time Off' && employee.paidTimeOff < leave.numberOfDays) {
      hasBalance = false;
    } else if (leave.leaveType === 'Sick Leave' && employee.sickLeave < leave.numberOfDays) {
      hasBalance = false;
    }
    
    if (!hasBalance) {
      return sendError(res, 400, 'Employee has insufficient leave balance');
    }
    
    // Update leave status
    leave.status = 'Approved';
    leave.approvedBy = req.user.userId;
    leave.approvalDate = new Date();
    if (comment) leave.rejectionReason = comment; // Can store approval comment here
    
    await leave.save();
    
    // Deduct leave balance
    if (leave.leaveType === 'Paid Time Off') {
      employee.paidTimeOff -= leave.numberOfDays;
    } else if (leave.leaveType === 'Sick Leave') {
      employee.sickLeave -= leave.numberOfDays;
    }
    
    await employee.save();
    
    // Create attendance records for the leave period
    const startDate = new Date(leave.startDate);
    const endDate = new Date(leave.endDate);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const leaveDate = new Date(d);
      leaveDate.setHours(0, 0, 0, 0);
      
      // Check if attendance record already exists
      const existingAttendance = await Attendance.findOne({
        userId: employee._id,
        date: leaveDate
      });
      
      if (!existingAttendance) {
        await Attendance.create({
          userId: employee._id,
          date: leaveDate,
          status: 'Leave',
          checkIn: null,
          checkOut: null,
          workHours: 0
        });
      } else {
        existingAttendance.status = 'Leave';
        await existingAttendance.save();
      }
    }
    
    // Create notification for employee
    await Notification.create({
      userId: employee._id,
      type: 'LEAVE_APPROVED',
      title: 'Leave Request Approved',
      message: `Your leave request from ${leave.startDate.toLocaleDateString()} to ${leave.endDate.toLocaleDateString()} has been approved.`,
      relatedId: leave._id,
      relatedModel: 'Leave'
    });
    
    return sendSuccess(res, 200, 'Leave request approved successfully', { leave });
  } catch (error) {
    console.error('Approve leave error:', error);
    return sendError(res, 500, 'Error approving leave request');
  }
};

/**
 * @desc    Reject leave request
 * @route   PUT /api/hr/leaves/:id/reject
 * @access  Private (HR)
 */
const rejectLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    
    const leave = await Leave.findById(id).populate('userId');
    
    if (!leave) {
      return sendError(res, 404, 'Leave request not found');
    }
    
    if (leave.status !== 'Pending') {
      return sendError(res, 400, `Leave request is already ${leave.status.toLowerCase()}`);
    }
    
    leave.status = 'Rejected';
    leave.approvedBy = req.user.userId;
    leave.approvalDate = new Date();
    leave.rejectionReason = reason || 'No reason provided';
    
    await leave.save();
    
    // Create notification for employee
    await Notification.create({
      userId: leave.userId._id,
      type: 'LEAVE_REJECTED',
      title: 'Leave Request Rejected',
      message: `Your leave request from ${leave.startDate.toLocaleDateString()} to ${leave.endDate.toLocaleDateString()} has been rejected. Reason: ${leave.rejectionReason}`,
      relatedId: leave._id,
      relatedModel: 'Leave'
    });
    
    return sendSuccess(res, 200, 'Leave request rejected successfully', { leave });
  } catch (error) {
    console.error('Reject leave error:', error);
    return sendError(res, 500, 'Error rejecting leave request');
  }
};

// ==================== NOTIFICATIONS ====================

/**
 * @desc    Get HR notifications
 * @route   GET /api/hr/notifications
 * @access  Private (HR)
 */
const getNotifications = async (req, res) => {
  try {
    const { unreadOnly = false } = req.query;
    
    const query = { userId: req.user.userId };
    
    if (unreadOnly === 'true') {
      query.read = false;
    }
    
    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
    
    const unreadCount = await Notification.countDocuments({ 
      userId: req.user.userId, 
      read: false 
    });
    
    return sendSuccess(res, 200, 'Notifications retrieved successfully', { 
      notifications,
      unreadCount
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    return sendError(res, 500, 'Error retrieving notifications');
  }
};

/**
 * @desc    Mark notification as read
 * @route   PUT /api/hr/notifications/:id/read
 * @access  Private (HR)
 */
const markNotificationRead = async (req, res) => {
  try {
    const { id } = req.params;
    
    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId: req.user.userId },
      { read: true, readAt: new Date() },
      { new: true }
    );
    
    if (!notification) {
      return sendError(res, 404, 'Notification not found');
    }
    
    return sendSuccess(res, 200, 'Notification marked as read', { notification });
  } catch (error) {
    console.error('Mark notification read error:', error);
    return sendError(res, 500, 'Error updating notification');
  }
};

/**
 * @desc    Mark all notifications as read
 * @route   PUT /api/hr/notifications/read-all
 * @access  Private (HR)
 */
const markAllNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.user.userId, read: false },
      { read: true, readAt: new Date() }
    );
    
    return sendSuccess(res, 200, 'All notifications marked as read');
  } catch (error) {
    console.error('Mark all notifications read error:', error);
    return sendError(res, 500, 'Error updating notifications');
  }
};

// ==================== EMPLOYEE CREATION ====================

/**
 * @desc    Create new employee account (HR only)
 * @route   POST /api/hr/employees/create
 * @access  Private (HR only)
 */
const createEmployee = async (req, res) => {
  try {
    const { 
      companyName,
      companyCode,
      firstName, 
      lastName, 
      email, 
      phone, 
      role,
      department,
      jobTitle,
      manager,
      location,
      dateOfJoining
    } = req.body;
    
    // Validation
    if (!companyName || !companyCode || !firstName || !lastName || !email || !phone || !dateOfJoining) {
      return sendError(res, 400, 'Required fields: companyName, companyCode, firstName, lastName, email, phone, dateOfJoining');
    }
    
    // Validate role (only Employee or HR)
    const employeeRole = role || 'Employee';
    if (!['Employee', 'HR'].includes(employeeRole)) {
      return sendError(res, 400, 'Invalid role. Must be Employee or HR.');
    }
    
    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendError(res, 400, 'Email already registered.');
    }
    
    // Extract year from date of joining
    const joiningDate = new Date(dateOfJoining);
    const yearOfJoining = joiningDate.getFullYear();
    
    // Generate Login ID
    const loginId = await User.generateLoginId(
      companyCode.toUpperCase(),
      firstName,
      lastName,
      yearOfJoining
    );
    
    // Generate Employee ID
    const employeeId = await User.generateEmployeeId(companyCode.toUpperCase());
    
    // Generate temporary password
    const temporaryPassword = User.generateTemporaryPassword();
    
    // Full name
    const fullName = `${firstName} ${lastName}`;
    
    // Create employee
    const employee = await User.create({
      loginId,
      employeeId,
      companyName,
      companyCode: companyCode.toUpperCase(),
      name: fullName,
      email,
      phone,
      password: temporaryPassword,
      role: employeeRole,
      department: department || 'Not Assigned',
      jobTitle: jobTitle || 'Employee',
      manager: manager || 'Not Assigned',
      location: location || 'Not Assigned',
      dateOfJoining: joiningDate,
      isFirstLogin: true,
      isTemporaryPassword: true,
      isActivated: false, // Employee must activate account via Sign Up
      emailVerified: false
    });
    
    // Send email with Login ID and temporary password
    const emailResult = await sendWelcomeEmail({
      email: employee.email,
      name: fullName,
      loginId: loginId,
      temporaryPassword: temporaryPassword,
      employeeId: employeeId,
      companyName: companyName
    });
    
    if (!emailResult.success) {
      console.warn('Failed to send welcome email:', emailResult.error);
    }
    
    return sendSuccess(res, 201, 'Employee account created successfully', {
      employee: {
        id: employee._id,
        loginId: employee.loginId,
        employeeId: employee.employeeId,
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        role: employee.role,
        department: employee.department,
        jobTitle: employee.jobTitle,
        manager: employee.manager,
        location: employee.location,
        dateOfJoining: employee.dateOfJoining,
        companyName: employee.companyName,
        companyCode: employee.companyCode
      },
      credentials: {
        loginId: loginId,
        temporaryPassword: temporaryPassword,
        email: email
      },
      emailSent: emailResult.success,
      message: emailResult.success 
        ? 'Login credentials have been sent to the employee email address.'
        : 'Employee created but email delivery failed. Please share credentials manually.'
    });
  } catch (error) {
    console.error('Create employee error:', error);
    if (error.code === 11000) {
      return sendError(res, 400, 'Employee with this email or login ID already exists.');
    }
    return sendError(res, 500, 'Error creating employee account. Please try again.');
  }
};

module.exports = {
  // Dashboard
  getDashboardStats,
  
  // Employee Management
  getEmployees,
  getEmployeeById,
  updateEmployee,
  getSalaryInfo,
  createEmployee,
  
  // Attendance
  getAttendanceRecords,
  
  // Leave Management
  getLeaveRequests,
  getLeaveById,
  approveLeave,
  rejectLeave,
  
  // Notifications
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
};
