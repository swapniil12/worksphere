const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    loginId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      immutable: true, // Cannot be changed after creation
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    companyCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ['Employee', 'HR', 'Admin'],
      default: 'Employee',
      required: true,
    },
    // Profile fields
    profilePicture: {
      type: String,
      default: null,
    },
    department: {
      type: String,
      default: 'Not Assigned',
    },
    jobTitle: {
      type: String,
      default: 'Employee',
    },
    manager: {
      type: String,
      default: 'Not Assigned',
    },
    location: {
      type: String,
      default: 'Not Assigned',
    },
    salary: {
      type: Number,
      default: 0,
    },
    about: {
      type: String,
      default: '',
    },
    skills: {
      type: [String],
      default: [],
    },
    certifications: {
      type: [String],
      default: [],
    },
    interests: {
      type: [String],
      default: [],
    },
    // Private Information
    dateOfBirth: {
      type: Date,
      default: null,
    },
    address: {
      type: String,
      default: '',
    },
    nationality: {
      type: String,
      default: '',
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', ''],
      default: '',
    },
    maritalStatus: {
      type: String,
      enum: ['Single', 'Married', 'Divorced', 'Widowed', ''],
      default: '',
    },
    personalEmail: {
      type: String,
      default: '',
    },
    dateOfJoining: {
      type: Date,
      default: null,
    },
    // Bank Details
    bankDetails: {
      accountNumber: {
        type: String,
        default: '',
      },
      bankName: {
        type: String,
        default: '',
      },
      ifscCode: {
        type: String,
        default: '',
      },
      panNumber: {
        type: String,
        default: '',
      },
      uanNumber: {
        type: String,
        default: '',
      },
    },
    // Salary Information (only accessible to Admin and Employee themselves)
    salaryInfo: {
      monthlyWage: {
        type: Number,
        default: 0,
      },
      workingDays: {
        type: Number,
        default: 26,
      },
      yearlyWage: {
        type: Number,
        default: 0,
      },
      breakTime: {
        type: Number,
        default: 1, // in hours
      },
      basicSalary: {
        type: Number,
        default: 0,
      },
      houseRentAllowance: {
        type: Number,
        default: 0,
      },
      standardAllowance: {
        type: Number,
        default: 0,
      },
      leaveTravelAllowance: {
        type: Number,
        default: 0,
      },
      fixedAllowance: {
        type: Number,
        default: 0,
      },
      employeePFContribution: {
        type: Number,
        default: 0,
      },
      employerPFContribution: {
        type: Number,
        default: 0,
      },
      employeesTax: {
        type: Number,
        default: 0,
      },
    },
    // Leave balances
    paidTimeOff: {
      type: Number,
      default: 15,
    },
    sickLeave: {
      type: Number,
      default: 10,
    },
    unpaidLeave: {
      type: Number,
      default: 0,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    isFirstLogin: {
      type: Boolean,
      default: true,
    },
    isTemporaryPassword: {
      type: Boolean,
      default: false,
    },
    isActivated: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
    },
    resetPasswordToken: {
      type: String,
    },
    resetPasswordExpires: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to generate Login ID in format: [CompanyCode][FirstInitial][LastInitial][Year][4-digit serial]
// Example: OIJD20230001
userSchema.statics.generateLoginId = async function (companyCode, firstName, lastName, yearOfJoining) {
  // Extract first letter of first name and last name
  const firstInitial = firstName.trim()[0].toUpperCase();
  const lastInitial = lastName.trim()[0].toUpperCase();
  
  // Find the highest serial number for this company and year
  const prefix = `${companyCode}${firstInitial}${lastInitial}${yearOfJoining}`;
  const lastEmployee = await this.findOne({ 
    loginId: new RegExp(`^${prefix}`),
    companyCode: companyCode
  }).sort({ loginId: -1 });
  
  let serialNumber = 1;
  if (lastEmployee && lastEmployee.loginId) {
    const lastSerial = parseInt(lastEmployee.loginId.slice(-4));
    serialNumber = lastSerial + 1;
  }
  
  // Pad serial number to 4 digits
  const paddedSerial = serialNumber.toString().padStart(4, '0');
  
  return `${prefix}${paddedSerial}`;
};

// Generate simple employee ID for internal use
userSchema.statics.generateEmployeeId = async function (companyCode) {
  const count = await this.countDocuments({ companyCode });
  const paddedNumber = (count + 1).toString().padStart(4, '0');
  return `EMP${paddedNumber}`;
};

// Generate temporary password (8 characters: letters + numbers)
userSchema.statics.generateTemporaryPassword = function () {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let password = '';
  for (let i = 0; i < 8; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

// Remove password from JSON response
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.verificationToken;
  delete user.resetPasswordToken;
  delete user.resetPasswordExpires;
  return user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
