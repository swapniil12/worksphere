# HRMS System - Test User Credentials & Authentication Guide

## 🔐 AUTHENTICATION FLOW

### Account Creation (HR Only)
1. **HR creates employee accounts** from HR Panel (`POST /api/hr/employees/create`)
2. **System auto-generates**:
   - **Login ID**: Format `[CompanyCode][FirstInitial][LastInitial][Year][4-digit serial]`
     - Example: `WSJA20200001` = WS (WorkSphere) + JA (John Anderson) + 2020 (year) + 0001 (serial)
   - **Employee ID**: Format `EMP0001`, `EMP0002`, etc.
   - **Temporary Password**: Auto-generated 8-character secure password
3. **Credentials sent to employee** via email (to be implemented)
4. **Employee activates account** via Sign Up page

### Sign Up Page (Account Activation Only)
- **URL**: `/signup`
- **Purpose**: First-time account activation (NOT public registration)
- **Requirements**:
  - Employee ID (provided by HR)
  - Email (must match HR-created email)
  - New password (minimum 8 characters)
  - Confirm password
- **Process**:
  1. System validates Employee ID exists in database
  2. Verifies email matches the Employee ID record
  3. Checks account is not already activated
  4. Sets new password (replaces temporary password)
  5. Marks account as activated
  6. Auto-verifies email
  7. Redirects to Sign In page
- **Restrictions**:
  - ❌ Cannot create new Employee IDs
  - ❌ Cannot activate already-activated accounts
  - ❌ Email must match HR-registered email

### Sign In Page
- **URL**: `/login`
- **Login Options**: Either Login ID OR Email + Password
  - Login ID: `WSJA20200001`
  - Email: `john.anderson@worksphere.com`
- **Security Checks**:
  - ✅ Account must be activated
  - ✅ Email must be verified
  - ✅ Password must be correct
- **Error Messages**:
  - Not activated: "Account not activated. Please activate your account using the link sent to your email."
  - Not verified: "Email not verified. Please verify your email before logging in."
  - Wrong credentials: "Invalid credentials."

---

## 👥 TEST USERS (All Pre-Activated)

All users share the same password: **password123**

### 1. John Anderson (Employee)
- **Login ID:** WSJA20200001
- **Employee ID:** EMP0001
- **Email:** john.anderson@worksphere.com
- **Password:** password123
- **Role:** Employee
- **Department:** Engineering
- **Job Title:** Senior Software Engineer
- **Monthly Salary:** ₹75,000
- **Status:** ✅ Activated & Verified

### 2. Sarah Johnson (HR Manager)
- **Login ID:** WSSJ20190001
- **Employee ID:** EMP0002
- **Email:** sarah.johnson@worksphere.com
- **Password:** password123
- **Role:** HR
- **Department:** Human Resources
- **Job Title:** HR Manager
- **Monthly Salary:** ₹65,000
- **Permissions:** Can create employees, manage payroll, approve leaves
- **Status:** ✅ Activated & Verified

### 3. Mike Davis (Designer)
- **Login ID:** WSMD20210001
- **Employee ID:** EMP0003
- **Email:** mike.davis@worksphere.com
- **Password:** password123
- **Role:** Employee
- **Department:** Design
- **Job Title:** UI/UX Designer
- **Monthly Salary:** ₹68,000
- **Status:** ✅ Activated & Verified

### 4. Emily Brown (CEO)
- **Login ID:** WSEB20180001
- **Employee ID:** EMP0004
- **Email:** emily.brown@worksphere.com
- **Password:** password123
- **Role:** HR (Full Admin Power)
- **Department:** Administration
- **Job Title:** CEO
- **Monthly Salary:** ₹1,20,000
- **Note:** Full access to all features including salary management

### 5. David Wilson (DevOps)
- **Email:** david.wilson@worksphere.com
- **Password:** password123
- **Role:** Employee
- **Department:** Engineering
- **Job Title:** DevOps Engineer
- **Employee ID:** EMP005
- **Monthly Salary:** ₹72,000

## 🎯 Testing Features

### As Employee (John, Mike, or David):
- ✅ View and edit own profile
- ✅ Mark attendance (Check In/Out)
- ✅ Apply for leave requests
- ✅ View own salary breakdown
- ❌ Cannot view other employees' data
- ❌ Cannot approve/reject leaves

### As HR (Sarah & Emily):
- ✅ View all employee profiles
- ✅ Manage attendance records
- ✅ Approve/reject leave requests
- ✅ View employee list and statistics
- ✅ View and edit salary details for all employees
- ✅ Manage salary structures
- ✅ Edit monthly wages and components
- ✅ View complete dashboard statistics

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
npm run seed  # Creates test users in database
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📱 Navigation

### Employee Dashboard (John, Mike, David):
- **Dashboard:** View personal stats
- **Attendance:** Check in/out, view attendance history
- **Leaves:** Apply for leave, view leave history
- **Profile:** View/edit personal information, view salary

### HR Dashboard (Sarah & Emily):
- **Employees Tab:** View all 18 employees
- **Attendance Tab:** Monitor daily attendance
- **Time Off Tab:** Approve/reject leave requests
- **Profile:** Click on any employee card to view their profile
- **Salary Management:** Edit wages, components, deductions for all employees

## 🔄 Current Implementation Status

### ✅ Working with Dummy Data:
- User authentication and login
- Multiple user roles (Employee, HR, Admin)
- Employee cards navigation
- Leave request submission & approval
- Salary display with calculations
- Profile viewing for different employees

### 🔌 Backend API (Created, Ready to Connect):
- User authentication endpoints
- Attendance tracking APIs
- Leave management APIs
- Salary CRUD operations with auto-calculations
- Role-based access control

### 📝 To Connect Backend:
Uncomment the API calls in frontend files:
- `EmployeeProfile.jsx` - fetchProfile() and fetchSalary()
- `EmployeeLeaves.jsx` - handleSubmit() and fetchLeaves()
- `HRDashboard.jsx` - handleApproveLeave() and handleRejectLeave()

## 💡 Key Features Implemented

1. **Role-Based Access Control**
   - Different dashboards for Employee/HR/Admin
   - Permission checks on salary access
   - Protected routes

2. **Salary System**
   - Auto-calculation of components
   - Basic (50%), HRA (50% of Basic), Performance Bonus (8.33%), LTA (8.93%)
   - Deductions: PF (12%), Professional Tax (₹200)
   - Displays Gross, Net, and Annual CTC

3. **Leave Management**
   - Employee submission with localStorage sync
   - HR approval/rejection with status updates
   - Real-time updates across dashboards

4. **Multi-User Support**
   - 5 different test users with unique profiles
   - Clicking on employee cards shows correct profile
   - Each user has unique salary data

## 🐛 Known Limitations (Demo Mode)

- Data stored in localStorage (resets on browser clear)
- Backend APIs created but not connected
- File uploads not implemented
- Email notifications not active
- Real-time updates require manual refresh in some cases

## 🔗 Database Seed Script

Run this to populate MongoDB with test users:
```bash
cd backend
node src/utils/seedUsers.js
```

This creates all 5 users with hashed passwords and salary records.
