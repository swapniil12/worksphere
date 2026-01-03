const Salary = require('../models/Salary');
const User = require('../models/User');

// Create salary record (ADMIN only)
exports.createSalary = async (req, res) => {
  try {
    const { employeeId, monthlyWage, workingDays, breakTime, components, deductions } = req.body;

    // Check if employee exists
    const employee = await User.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    // Check if salary record already exists
    const existingSalary = await Salary.findOne({ employeeId });
    if (existingSalary) {
      return res.status(400).json({ success: false, message: 'Salary record already exists for this employee' });
    }

    // Default components if not provided
    const defaultComponents = components || [
      { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 0 },
      { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 0 },
      { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 0 },
      { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 0 },
      { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 0 },
      { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 0 }
    ];

    const salary = new Salary({
      employeeId,
      monthlyWage,
      workingDays: workingDays || 22,
      breakTime: breakTime || 60,
      components: defaultComponents,
      deductions: deductions || {
        employeePF: { percentage: 12, amount: 0 },
        employerPF: { percentage: 12, amount: 0 },
        professionalTax: { amount: 200 }
      }
    });

    await salary.save();

    res.status(201).json({
      success: true,
      message: 'Salary record created successfully',
      data: { salary }
    });
  } catch (error) {
    console.error('Error creating salary:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Get salary by employee ID (HR and EMPLOYEE can view)
exports.getSalaryByEmployeeId = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const requestingUser = req.user;

    // HR can view any employee's salary
    // EMPLOYEE can only view their own salary
    if (requestingUser.role === 'EMPLOYEE' && requestingUser.id !== employeeId) {
      return res.status(403).json({ 
        success: false, 
        message: 'You can only view your own salary' 
      });
    }

    const salary = await Salary.findOne({ employeeId }).populate('employeeId', 'name email employeeId');
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    res.status(200).json({
      success: true,
      data: { salary }
    });
  } catch (error) {
    console.error('Error fetching salary:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Update salary (ADMIN only)
exports.updateSalary = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { monthlyWage, workingDays, breakTime, components, deductions } = req.body;

    const salary = await Salary.findOne({ employeeId });
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    // Update fields
    if (monthlyWage !== undefined) salary.monthlyWage = monthlyWage;
    if (workingDays !== undefined) salary.workingDays = workingDays;
    if (breakTime !== undefined) salary.breakTime = breakTime;
    if (components) salary.components = components;
    if (deductions) salary.deductions = deductions;

    await salary.save(); // Pre-save hook will recalculate everything

    res.status(200).json({
      success: true,
      message: 'Salary updated successfully',
      data: { salary }
    });
  } catch (error) {
    console.error('Error updating salary:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Update only monthly wage (ADMIN only - triggers recalculation)
exports.updateMonthlyWage = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { monthlyWage } = req.body;

    if (!monthlyWage || monthlyWage <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Valid monthly wage is required' 
      });
    }

    const salary = await Salary.findOne({ employeeId });
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    salary.monthlyWage = monthlyWage;
    await salary.save(); // This will trigger auto-recalculation

    res.status(200).json({
      success: true,
      message: 'Monthly wage updated and salary recalculated',
      data: { salary }
    });
  } catch (error) {
    console.error('Error updating monthly wage:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Update salary components (ADMIN only)
exports.updateComponents = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { components } = req.body;

    if (!components || !Array.isArray(components)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Valid components array is required' 
      });
    }

    const salary = await Salary.findOne({ employeeId });
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    salary.components = components;
    await salary.save(); // This will trigger auto-recalculation

    res.status(200).json({
      success: true,
      message: 'Salary components updated',
      data: { salary }
    });
  } catch (error) {
    console.error('Error updating components:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Update deductions (ADMIN only)
exports.updateDeductions = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { deductions } = req.body;

    if (!deductions) {
      return res.status(400).json({ 
        success: false, 
        message: 'Deductions data is required' 
      });
    }

    const salary = await Salary.findOne({ employeeId });
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    salary.deductions = deductions;
    await salary.save(); // This will trigger auto-recalculation

    res.status(200).json({
      success: true,
      message: 'Deductions updated',
      data: { salary }
    });
  } catch (error) {
    console.error('Error updating deductions:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Delete salary record (ADMIN only)
exports.deleteSalary = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const salary = await Salary.findOneAndDelete({ employeeId });
    
    if (!salary) {
      return res.status(404).json({ 
        success: false, 
        message: 'Salary record not found' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Salary record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting salary:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// Check if salary exists (returns metadata only, no numbers - can be used by HR)
exports.checkSalaryExists = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const salary = await Salary.findOne({ employeeId }).select('employeeId createdAt updatedAt');
    
    res.status(200).json({
      success: true,
      data: { 
        exists: !!salary,
        metadata: salary ? {
          employeeId: salary.employeeId,
          createdAt: salary.createdAt,
          updatedAt: salary.updatedAt
        } : null
      }
    });
  } catch (error) {
    console.error('Error checking salary existence:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
