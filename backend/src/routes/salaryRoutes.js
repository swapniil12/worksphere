const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

// Create salary record (HR only)
router.post(
  '/salary',
  authenticate,
  authorize('HR'),
  salaryController.createSalary
);

// Get salary by employee ID (HR and EMPLOYEE can access)
router.get(
  '/salary/:employeeId',
  authenticate,
  salaryController.getSalaryByEmployeeId
);

// Update salary (HR only)
router.put(
  '/salary/:employeeId',
  authenticate,
  authorize('HR'),
  salaryController.updateSalary
);

// Update monthly wage (HR only)
router.patch(
  '/salary/:employeeId/wage',
  authenticate,
  authorize('HR'),
  salaryController.updateMonthlyWage
);

// Update salary components (HR only)
router.patch(
  '/salary/:employeeId/components',
  authenticate,
  authorize('HR'),
  salaryController.updateComponents
);

// Update deductions (HR only)
router.patch(
  '/salary/:employeeId/deductions',
  authenticate,
  authorize('HR'),
  salaryController.updateDeductions
);

// Delete salary record (HR only)
router.delete(
  '/salary/:employeeId',
  authenticate,
  authorize('HR'),
  salaryController.deleteSalary
);

// Check if salary exists (metadata only - anyone authenticated)
router.get(
  '/salary/:employeeId/exists',
  authenticate,
  salaryController.checkSalaryExists
);

module.exports = router;
