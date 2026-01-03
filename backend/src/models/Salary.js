const mongoose = require('mongoose');

const salaryComponentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['Basic Salary', 'House Rent Allowance', 'Standard Allowance', 'Performance Bonus', 'Leave Travel Allowance', 'Fixed Allowance']
  },
  calculationType: {
    type: String,
    required: true,
    enum: ['PERCENTAGE', 'FIXED_AMOUNT', 'PERCENTAGE_OF_BASIC']
  },
  value: {
    type: Number,
    required: true
  },
  calculatedAmount: {
    type: Number,
    required: true,
    default: 0
  }
});

const deductionSchema = new mongoose.Schema({
  employeePF: {
    percentage: { type: Number, default: 12 },
    amount: { type: Number, default: 0 }
  },
  employerPF: {
    percentage: { type: Number, default: 12 },
    amount: { type: Number, default: 0 }
  },
  professionalTax: {
    amount: { type: Number, default: 200 }
  }
});

const salarySchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  wageType: {
    type: String,
    default: 'FIXED',
    enum: ['FIXED']
  },
  monthlyWage: {
    type: Number,
    required: true,
    min: 0
  },
  yearlyWage: {
    type: Number,
    default: 0
  },
  workingDays: {
    type: Number,
    default: 22
  },
  breakTime: {
    type: Number,
    default: 60 // in minutes
  },
  components: [salaryComponentSchema],
  deductions: deductionSchema,
  grossSalary: {
    type: Number,
    default: 0
  },
  totalDeductions: {
    type: Number,
    default: 0
  },
  netSalary: {
    type: Number,
    default: 0
  },
  annualCTC: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Auto-calculate salary components before saving
salarySchema.pre('save', function(next) {
  const salary = this;
  
  // Calculate yearly wage
  salary.yearlyWage = salary.monthlyWage * 12;
  
  // Find Basic Salary component
  const basicComponent = salary.components.find(c => c.name === 'Basic Salary');
  let basicAmount = 0;
  
  // Calculate each component
  salary.components.forEach(component => {
    if (component.name === 'Basic Salary') {
      // Basic is percentage of monthly wage
      if (component.calculationType === 'PERCENTAGE') {
        component.calculatedAmount = (salary.monthlyWage * component.value) / 100;
      } else {
        component.calculatedAmount = component.value;
      }
      basicAmount = component.calculatedAmount;
    } else if (component.name === 'House Rent Allowance') {
      // HRA is percentage of Basic
      if (component.calculationType === 'PERCENTAGE_OF_BASIC' && basicAmount > 0) {
        component.calculatedAmount = (basicAmount * component.value) / 100;
      } else if (component.calculationType === 'PERCENTAGE') {
        component.calculatedAmount = (salary.monthlyWage * component.value) / 100;
      } else {
        component.calculatedAmount = component.value;
      }
    } else if (component.name === 'Fixed Allowance') {
      // Fixed Allowance will be calculated last
      component.calculatedAmount = 0; // Placeholder
    } else {
      // Other components are percentage of wage or fixed
      if (component.calculationType === 'PERCENTAGE') {
        component.calculatedAmount = (salary.monthlyWage * component.value) / 100;
      } else {
        component.calculatedAmount = component.value;
      }
    }
  });
  
  // Calculate Fixed Allowance (wage minus sum of all other components)
  const fixedAllowanceComponent = salary.components.find(c => c.name === 'Fixed Allowance');
  if (fixedAllowanceComponent) {
    const sumOfOtherComponents = salary.components
      .filter(c => c.name !== 'Fixed Allowance')
      .reduce((sum, c) => sum + c.calculatedAmount, 0);
    
    fixedAllowanceComponent.calculatedAmount = Math.max(0, salary.monthlyWage - sumOfOtherComponents);
  }
  
  // Calculate gross salary (sum of all components)
  salary.grossSalary = salary.components.reduce((sum, c) => sum + c.calculatedAmount, 0);
  
  // Calculate deductions
  salary.deductions.employeePF.amount = (salary.grossSalary * salary.deductions.employeePF.percentage) / 100;
  salary.deductions.employerPF.amount = (salary.grossSalary * salary.deductions.employerPF.percentage) / 100;
  
  salary.totalDeductions = salary.deductions.employeePF.amount + salary.deductions.professionalTax.amount;
  
  // Calculate net salary
  salary.netSalary = salary.grossSalary - salary.totalDeductions;
  
  // Calculate annual CTC (includes employer PF)
  salary.annualCTC = (salary.grossSalary * 12) + (salary.deductions.employerPF.amount * 12);
  
  next();
});

const Salary = mongoose.model('Salary', salarySchema);

module.exports = Salary;
