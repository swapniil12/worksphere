const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Salary = require('../models/Salary');
require('dotenv').config();

const seedUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hrms');
    console.log('Connected to MongoDB');

    // Clear existing users (optional - comment out to keep existing users)
    // await User.deleteMany({});
    // await Salary.deleteMany({});
    // console.log('Cleared existing users');

    // Hash password for all users
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create test users
    const users = [
      {
        employeeId: 'EMP0001',
        loginId: 'WSJA2020001',
        companyName: 'WorkSphere Inc',
        companyCode: 'WS',
        name: 'John Anderson',
        email: 'john.anderson@worksphere.com',
        phone: '+1234567890',
        password: hashedPassword,
        role: 'Employee',
        department: 'Engineering',
        jobTitle: 'Senior Software Engineer',
        manager: 'Sarah Johnson',
        location: 'New York',
        salary: 75000,
        dateOfBirth: '1990-05-15',
        gender: 'Male',
        maritalStatus: 'Married',
        address: '123 Tech Street, New York, NY 10001',
        nationality: 'American',
        dateOfJoining: '2020-03-15',
        emailVerified: true,
        isFirstLogin: false,
        isTemporaryPassword: false,
        isActivated: true
      },
      {
        employeeId: 'EMP0002',
        loginId: 'WSSJ2019001',
        companyName: 'WorkSphere Inc',
        companyCode: 'WS',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@worksphere.com',
        phone: '+1234567891',
        password: hashedPassword,
        role: 'HR',
        department: 'Human Resources',
        jobTitle: 'HR Manager',
        manager: 'Emily Brown',
        location: 'New York',
        salary: 65000,
        dateOfBirth: '1988-08-22',
        gender: 'Female',
        maritalStatus: 'Single',
        address: '456 HR Avenue, New York, NY 10002',
        nationality: 'American',
        dateOfJoining: '2019-06-01',
        emailVerified: true,
        isFirstLogin: false,
        isTemporaryPassword: false,
        isActivated: true
      },
      {
        employeeId: 'EMP0003',
        loginId: 'WSMD2021001',
        companyName: 'WorkSphere Inc',
        companyCode: 'WS',
        name: 'Mike Davis',
        email: 'mike.davis@worksphere.com',
        phone: '+1234567892',
        password: hashedPassword,
        role: 'Employee',
        department: 'Design',
        jobTitle: 'UI/UX Designer',
        manager: 'Lisa Anderson',
        location: 'San Francisco',
        salary: 68000,
        dateOfBirth: '1992-03-10',
        gender: 'Male',
        maritalStatus: 'Single',
        address: '789 Design Lane, San Francisco, CA 94102',
        nationality: 'American',
        dateOfJoining: '2021-01-10',
        emailVerified: true,
        isFirstLogin: false,
        isTemporaryPassword: false,
        isActivated: true
      },
      {
        employeeId: 'EMP0004',
        loginId: 'WSEB2018001',
        companyName: 'WorkSphere Inc',
        companyCode: 'WS',
        name: 'Emily Brown',
        email: 'emily.brown@worksphere.com',
        phone: '+1234567893',
        password: hashedPassword,
        role: 'HR',
        department: 'Administration',
        jobTitle: 'CEO',
        manager: 'Board of Directors',
        location: 'New York',
        salary: 120000,
        dateOfBirth: '1985-11-30',
        gender: 'Female',
        maritalStatus: 'Married',
        address: '321 Executive Plaza, New York, NY 10003',
        nationality: 'American',
        dateOfJoining: '2018-01-01',
        emailVerified: true,
        isFirstLogin: false,
        isTemporaryPassword: false,
        isActivated: true
      },
      {
        employeeId: 'EMP0005',
        loginId: 'WSDW2020002',
        companyName: 'WorkSphere Inc',
        companyCode: 'WS',
        name: 'David Wilson',
        email: 'david.wilson@worksphere.com',
        phone: '+1234567894',
        password: hashedPassword,
        role: 'Employee',
        department: 'Engineering',
        jobTitle: 'DevOps Engineer',
        manager: 'Sarah Johnson',
        location: 'Seattle',
        salary: 72000,
        dateOfBirth: '1991-07-18',
        gender: 'Male',
        maritalStatus: 'Single',
        address: '555 Cloud Street, Seattle, WA 98101',
        nationality: 'American',
        dateOfJoining: '2020-09-01',
        emailVerified: true,
        isFirstLogin: false,
        isTemporaryPassword: false,
        isActivated: true
      }
    ];

    // Insert users
    const createdUsers = await User.insertMany(users);
    console.log(`✓ Created ${createdUsers.length} users successfully!`);

    // Create salary records for each user
    const salaryRecords = createdUsers.map(user => ({
      employeeId: user._id,
      monthlyWage: user.salary,
      workingDays: 22,
      breakTime: 60,
      components: [
        { name: 'Basic Salary', calculationType: 'PERCENTAGE', value: 50, calculatedAmount: 0 },
        { name: 'House Rent Allowance', calculationType: 'PERCENTAGE_OF_BASIC', value: 50, calculatedAmount: 0 },
        { name: 'Standard Allowance', calculationType: 'FIXED_AMOUNT', value: 1000, calculatedAmount: 0 },
        { name: 'Performance Bonus', calculationType: 'PERCENTAGE', value: 8.33, calculatedAmount: 0 },
        { name: 'Leave Travel Allowance', calculationType: 'PERCENTAGE', value: 8.93, calculatedAmount: 0 },
        { name: 'Fixed Allowance', calculationType: 'FIXED_AMOUNT', value: 0, calculatedAmount: 0 }
      ],
      deductions: {
        employeePF: { percentage: 12, amount: 0 },
        employerPF: { percentage: 12, amount: 0 },
        professionalTax: { amount: 200 }
      }
    }));

    const createdSalaries = await Salary.insertMany(salaryRecords);
    console.log(`✓ Created ${createdSalaries.length} salary records successfully!`);

    console.log('\n🎉 Seed completed successfully!\n');
    console.log('📧 TEST USER CREDENTIALS:');
    console.log('================================');
    console.log('1. Employee (John Anderson)');
    console.log('   Login ID: WSJA20200001');
    console.log('   Email: john.anderson@worksphere.com');
    console.log('   Password: password123');
    console.log('   Role: Employee');
    console.log('');
    console.log('2. HR Manager (Sarah Johnson)');
    console.log('   Login ID: WSSJ20190001');
    console.log('   Email: sarah.johnson@worksphere.com');
    console.log('   Password: password123');
    console.log('   Role: HR');
    console.log('');
    console.log('3. Designer (Mike Davis)');
    console.log('   Login ID: WSMD20210001');
    console.log('   Email: mike.davis@worksphere.com');
    console.log('   Password: password123');
    console.log('   Role: Employee');
    console.log('');
    console.log('4. Admin (Emily Brown)');
    console.log('   Login ID: WSEB20180001');
    console.log('   Email: emily.brown@worksphere.com');
    console.log('   Password: password123');
    console.log('   Role: HR');
    console.log('');
    console.log('5. DevOps (David Wilson)');
    console.log('   Login ID: WSDW20200002');
    console.log('   Email: david.wilson@worksphere.com');
    console.log('   Password: password123');
    console.log('   Role: Employee');
    console.log('================================');
    console.log('\n💡 You can login using either Login ID or Email');
    console.log('================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed
seedUsers();
