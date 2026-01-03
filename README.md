# WorkSphere - Human Resource Management System (HRMS)

A comprehensive role-based HRMS built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🎯 Project Overview

WorkSphere is a complete Human Resource Management System designed to manage:
- Employee onboarding and profile management
- Attendance tracking with check-in/check-out
- Leave and time-off management
- Payroll visibility
- Approval workflows for HR and Admin

## 👥 User Roles

### 1. Employee
- Limited access to own data
- View and edit own profile (limited fields)
- Check-in / Check-out functionality
- View own attendance history
- Apply for leave and view leave status
- View own payroll (read-only)

### 2. HR Officer
- Management and approval privileges
- View all employees
- View attendance of all employees
- Approve or reject leave requests
- View payroll details

### 3. Admin
- Full system control
- Manage employees
- Manage attendance and leave approvals
- Manage payroll and salary structure

## 🔐 Authentication & Authorization

### Key Features
- **JWT-based authentication** with secure token management
- **Role-based access control** enforced on backend
- **No public registration** - accounts created by Admin/HR only
- **Automatic role-based routing** after login
- **Email verification** support (ready for implementation)
- **Password security** with bcrypt hashing

### Authentication Rules
1. Users cannot self-register
2. Role is assigned during account creation by Admin/HR
3. Login does NOT allow role selection
4. Users are automatically redirected based on their role
5. Backend enforces all authorization rules
6. Frontend does not control permissions

## 📁 Project Structure

```
worksphere/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── models/
│   │   │   └── User.js               # User model with schema
│   │   ├── controllers/
│   │   │   └── authController.js     # Auth logic
│   │   ├── routes/
│   │   │   └── authRoutes.js         # Auth endpoints
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js     # JWT verification & role auth
│   │   │   └── errorHandler.js       # Global error handling
│   │   ├── utils/
│   │   │   ├── jwtUtils.js           # JWT operations
│   │   │   └── responseHandler.js    # Standard responses
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Server entry point
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/               # Reusable components
    │   ├── pages/
    │   │   ├── Login.jsx             # Login page
    │   │   ├── SignUp.jsx            # Sign up page
    │   │   ├── EmployeeDashboard.jsx # Employee dashboard
    │   │   ├── HRDashboard.jsx       # HR dashboard
    │   │   └── Unauthorized.jsx      # 403 page
    │   ├── services/
    │   │   └── authService.js        # API calls
    │   ├── context/
    │   │   └── AuthContext.jsx       # Auth state management
    │   ├── routes/
    │   │   ├── ProtectedRoute.jsx    # Protected route wrapper
    │   │   └── PublicRoute.jsx       # Public route wrapper
    │   ├── styles/
    │   │   └── Auth.css              # Authentication styles
    │   ├── App.jsx                   # Main app with routing
    │   ├── main.jsx                  # React entry point
    │   └── index.css                 # Global styles
    ├── index.html
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Configure environment variables in .env:**
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/worksphere
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

5. **Start MongoDB:**
```bash
# If using local MongoDB
mongod
```

6. **Run the backend server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Configure environment variables in .env:**
```env
VITE_API_URL=http://localhost:5000/api
```

5. **Run the frontend:**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/signup` | Register new user | Public* |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| POST | `/api/auth/verify-email` | Verify email | Public |
| POST | `/api/auth/change-password` | Change password | Private |
| POST | `/api/auth/logout` | Logout user | Private |

*In production, signup should be restricted to Admin/HR only

### Request Examples

#### Sign Up
```json
POST /api/auth/signup
{
  "companyName": "TechCorp",
  "name": "John Doe",
  "email": "john.doe@techcorp.com",
  "phone": "+1234567890",
  "role": "Employee",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!"
}
```

#### Login
```json
POST /api/auth/login
{
  "email": "john.doe@techcorp.com",
  "password": "SecurePass123!"
}
```

#### Response Format
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "employeeId": "TEC JD2026001",
      "name": "John Doe",
      "email": "john.doe@techcorp.com",
      "role": "Employee",
      "companyName": "TechCorp",
      "emailVerified": false,
      "isFirstLogin": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

## 🎨 UI Features

### Sign Up Page
- Company name input with upload icon
- Full name field
- Email address
- Phone number
- Role toggle (Employee / HR)
- Password with show/hide
- Confirm password with show/hide
- Auto-generated Employee ID
- Responsive design matching wireframe

### Login Page
- Email field
- Password with show/hide
- Forgot password link
- OAuth options (Google, GitHub) - UI ready
- Terms & Privacy Policy link
- Link to Sign Up page
- Beautiful dashboard preview

### Features Matching Wireframes
✅ Teal gradient left panel (#0d7377 to #14a19f)
✅ Feature showcase cards
✅ Dashboard statistics preview
✅ White form panel with rounded corners
✅ Icon-based design elements
✅ Smooth animations and hover effects
✅ Fully responsive layout
✅ Professional typography and spacing

## 🔒 Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Tokens**: Secure token generation and verification
3. **Role-Based Middleware**: Backend authorization enforcement
4. **Input Validation**: Server-side validation for all inputs
5. **Error Handling**: Comprehensive error responses
6. **CORS Protection**: Configured CORS policy
7. **Helmet.js**: Security headers
8. **Environment Variables**: Sensitive data protection

## 🔑 Employee ID Generation

Format: `[CompanyCode][Initials][Year][Serial]`

Example: `TEC JD2026001`
- `TEC` - First 3 letters of company name
- `JD` - First and last name initials
- `2026` - Current year
- `001` - Auto-incremented serial number

## 🛣️ Routes & Access Control

### Public Routes
- `/login` - Login page
- `/signup` - Sign up page (will be restricted in production)

### Protected Routes

#### Employee Access
- `/employee/dashboard` - Employee dashboard

#### HR/Admin Access
- `/hr/dashboard` - HR dashboard

### Special Routes
- `/unauthorized` - 403 Access Denied page
- `/` - Redirects to login

## 🧪 Testing

### Test User Accounts
After setting up, create test accounts:

```javascript
// Employee Account
{
  companyName: "TechCorp",
  name: "John Employee",
  email: "employee@test.com",
  phone: "1234567890",
  role: "Employee",
  password: "Test1234"
}

// HR Account
{
  companyName: "TechCorp",
  name: "Jane HR",
  email: "hr@test.com",
  phone: "0987654321",
  role: "HR",
  password: "Test1234"
}
```

## 🎯 Implementation Status

### ✅ Completed Features
- Backend API with Express.js
- MongoDB database setup
- User model with schema
- JWT authentication
- Role-based authorization
- Sign up functionality
- Login functionality
- Protected routes
- Public routes
- Role-based dashboards
- UI matching wireframes exactly
- Responsive design
- Error handling
- Token management
- Password hashing

### 🚧 Future Phases
- Employee profile management
- Attendance tracking (check-in/check-out)
- Leave management system
- Payroll module
- HR approval workflows
- Admin panel
- Email verification (SMTP integration)
- OAuth integration (Google, GitHub)
- Password reset functionality
- Real-time notifications
- Reports and analytics

## 📝 Development Guidelines

### Code Style
- Use consistent naming conventions
- Follow ESLint rules
- Write meaningful comments
- Keep functions small and focused
- Use async/await for asynchronous operations

### Git Workflow
1. Create feature branches
2. Commit with descriptive messages
3. Test before pushing
4. Create pull requests for review

### Environment Best Practices
- Never commit .env files
- Use .env.example for reference
- Change JWT_SECRET in production
- Use strong passwords
- Enable HTTPS in production

## 🔧 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
# Windows: net start MongoDB
# Linux/Mac: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
# Windows: netstat -ano | findstr :5000
# Linux/Mac: lsof -ti:5000 | xargs kill -9
```

### CORS Errors
Ensure backend CORS is configured:
```javascript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

## 📚 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **Morgan** - Logging
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **Context API** - State management

## 👨‍💻 Author

WorkSphere HRMS - Built with ❤️ using MERN Stack

## 📄 License

This project is private and confidential.

---

**Note**: This is Phase 1 (Authentication & Authorization). Additional features will be implemented in subsequent phases.
