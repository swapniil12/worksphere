# 📁 WorkSphere HRMS - Complete File Structure

```
worksphere/
│
├── 📄 README.md                          # Main documentation
├── 📄 QUICKSTART.md                      # Quick setup guide
├── 📄 API_DOCUMENTATION.md               # API reference
├── 📄 SUMMARY.md                         # Implementation summary
├── 📄 CHECKLIST.md                       # Setup verification
│
├── 📁 backend/                           # Node.js + Express Backend
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   └── 📄 database.js           # MongoDB connection config
│   │   │
│   │   ├── 📁 models/
│   │   │   └── 📄 User.js               # User schema & methods
│   │   │       ├── Fields: employeeId, name, email, etc.
│   │   │       ├── Methods: comparePassword, generateEmployeeId
│   │   │       └── Pre-save hooks for password hashing
│   │   │
│   │   ├── 📁 controllers/
│   │   │   └── 📄 authController.js     # Authentication logic
│   │   │       ├── signup()             # User registration
│   │   │       ├── login()              # User authentication
│   │   │       ├── getMe()              # Get current user
│   │   │       ├── verifyEmail()        # Email verification
│   │   │       ├── changePassword()     # Password change
│   │   │       └── logout()             # User logout
│   │   │
│   │   ├── 📁 routes/
│   │   │   └── 📄 authRoutes.js         # Authentication endpoints
│   │   │       ├── POST /signup         # Public
│   │   │       ├── POST /login          # Public
│   │   │       ├── GET  /me             # Protected
│   │   │       ├── POST /verify-email   # Public
│   │   │       ├── POST /change-password # Protected
│   │   │       └── POST /logout         # Protected
│   │   │
│   │   ├── 📁 middlewares/
│   │   │   ├── 📄 authMiddleware.js     # Authentication & authorization
│   │   │   │   ├── authenticate()       # Verify JWT token
│   │   │   │   ├── authorize()          # Check user role
│   │   │   │   └── requireEmailVerification()
│   │   │   │
│   │   │   └── 📄 errorHandler.js       # Global error handling
│   │   │       └── Handles validation, duplicate, JWT errors
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── 📄 jwtUtils.js           # JWT operations
│   │   │   │   ├── generateToken()      # Create JWT
│   │   │   │   ├── verifyToken()        # Validate JWT
│   │   │   │   ├── generateVerificationToken()
│   │   │   │   └── generateResetToken()
│   │   │   │
│   │   │   └── 📄 responseHandler.js    # Standard responses
│   │   │       ├── sendSuccess()        # Success response
│   │   │       └── sendError()          # Error response
│   │   │
│   │   ├── 📄 app.js                    # Express app configuration
│   │   │   ├── Middleware setup (CORS, Helmet, Morgan)
│   │   │   ├── Route mounting
│   │   │   └── Error handler
│   │   │
│   │   └── 📄 server.js                 # Server entry point
│   │       ├── Environment config
│   │       ├── Database connection
│   │       └── Server start
│   │
│   ├── 📄 .env                          # Environment variables
│   ├── 📄 .env.example                  # Environment template
│   ├── 📄 .gitignore                    # Git ignore rules
│   └── 📄 package.json                  # Dependencies & scripts
│
└── 📁 frontend/                         # React + Vite Frontend
    ├── 📁 src/
    │   ├── 📁 components/               # Reusable components (future)
    │   │
    │   ├── 📁 pages/
    │   │   ├── 📄 SignUp.jsx            # User registration page
    │   │   │   ├── Form with all fields
    │   │   │   ├── Role toggle (Employee/HR)
    │   │   │   ├── Password visibility toggle
    │   │   │   ├── Form validation
    │   │   │   └── Auto-redirect after signup
    │   │   │
    │   │   ├── 📄 Login.jsx             # User login page
    │   │   │   ├── Email & password fields
    │   │   │   ├── Password visibility toggle
    │   │   │   ├── Forgot password link
    │   │   │   ├── OAuth buttons (Google, GitHub)
    │   │   │   └── Auto-redirect after login
    │   │   │
    │   │   ├── 📄 EmployeeDashboard.jsx # Employee dashboard
    │   │   │   ├── User info display
    │   │   │   ├── Employee ID card
    │   │   │   ├── Role badge
    │   │   │   └── Logout button
    │   │   │
    │   │   ├── 📄 HRDashboard.jsx       # HR dashboard
    │   │   │   ├── User info display
    │   │   │   ├── Management stats
    │   │   │   ├── Quick actions
    │   │   │   └── Logout button
    │   │   │
    │   │   └── 📄 Unauthorized.jsx      # 403 Access Denied
    │   │       └── Error message with back button
    │   │
    │   ├── 📁 services/
    │   │   └── 📄 authService.js        # API integration
    │   │       ├── Axios instance with interceptors
    │   │       ├── signup()             # Call signup API
    │   │       ├── login()              # Call login API
    │   │       ├── getMe()              # Get user profile
    │   │       ├── verifyEmail()        # Verify email
    │   │       ├── changePassword()     # Change password
    │   │       └── logout()             # Logout
    │   │
    │   ├── 📁 context/
    │   │   └── 📄 AuthContext.jsx       # Global authentication state
    │   │       ├── AuthProvider         # Context provider
    │   │       ├── useAuth hook         # Use auth state
    │   │       ├── State: user, token, loading, error
    │   │       ├── Actions: signup, login, logout
    │   │       └── Helpers: isAuthenticated, hasRole
    │   │
    │   ├── 📁 routes/
    │   │   ├── 📄 ProtectedRoute.jsx    # Protected route wrapper
    │   │   │   ├── Checks authentication
    │   │   │   ├── Checks role authorization
    │   │   │   └── Redirects if unauthorized
    │   │   │
    │   │   └── 📄 PublicRoute.jsx       # Public route wrapper
    │   │       ├── Redirects if already logged in
    │   │       └── Based on user role
    │   │
    │   ├── 📁 styles/
    │   │   └── 📄 Auth.css              # Authentication styles
    │   │       ├── Teal gradient theme
    │   │       ├── Responsive design
    │   │       ├── Form styles
    │   │       ├── Button styles
    │   │       └── Animation effects
    │   │
    │   ├── 📁 utils/                    # Utility functions (future)
    │   │
    │   ├── 📄 App.jsx                   # Main application component
    │   │   ├── Router setup
    │   │   ├── AuthProvider wrapper
    │   │   ├── Route definitions
    │   │   └── Public & protected routes
    │   │
    │   ├── 📄 main.jsx                  # React entry point
    │   │   └── Renders App to DOM
    │   │
    │   └── 📄 index.css                 # Global styles
    │       └── Reset & base styles
    │
    ├── 📄 index.html                    # HTML template
    ├── 📄 vite.config.js                # Vite configuration
    ├── 📄 .env                          # Environment variables
    ├── 📄 .env.example                  # Environment template
    ├── 📄 .gitignore                    # Git ignore rules
    └── 📄 package.json                  # Dependencies & scripts
```

---

## 📊 File Statistics

### Backend
```
Total Files: 12
├── Configuration: 1
├── Models: 1
├── Controllers: 1
├── Routes: 1
├── Middlewares: 2
├── Utils: 2
├── Core: 2
└── Config: 2
```

### Frontend
```
Total Files: 16
├── Pages: 5
├── Services: 1
├── Context: 1
├── Routes: 2
├── Styles: 2
├── Core: 2
└── Config: 3
```

### Documentation
```
Total Files: 5
├── README.md
├── QUICKSTART.md
├── API_DOCUMENTATION.md
├── SUMMARY.md
└── CHECKLIST.md
```

---

## 🎯 Key Files Explained

### Backend Core Files

**server.js** - Application entry point
- Loads environment variables
- Connects to MongoDB
- Starts Express server
- Handles unhandled rejections

**app.js** - Express application setup
- Configures middleware (CORS, Helmet, Morgan)
- Mounts routes
- Error handling
- Health check endpoint

**User.js** - User data model
- MongoDB schema definition
- Password hashing pre-save hook
- Employee ID generation
- Password comparison method
- JSON serialization

**authController.js** - Business logic
- User registration with validation
- User authentication
- Profile retrieval
- Email verification
- Password management

**authMiddleware.js** - Security layer
- JWT token verification
- Role-based authorization
- Email verification check
- Request enrichment

### Frontend Core Files

**App.jsx** - Application root
- React Router setup
- Authentication provider
- Route definitions
- Public/protected routes

**AuthContext.jsx** - State management
- Global auth state
- Login/logout actions
- Token management
- User persistence

**SignUp.jsx** - Registration UI
- Beautiful form design
- Role selection toggle
- Real-time validation
- API integration

**Login.jsx** - Authentication UI
- Clean login form
- Password visibility
- OAuth UI (ready)
- Remember me (ready)

---

## 🔄 Data Flow

### Sign Up Flow
```
SignUp.jsx
    ↓ (form submit)
AuthContext.signup()
    ↓ (API call)
authService.signup()
    ↓ (HTTP POST)
Backend: POST /api/auth/signup
    ↓
authController.signup()
    ↓
User.create() + User.generateEmployeeId()
    ↓
MongoDB
    ↓ (user saved)
JWT Token Generated
    ↓
Response to Frontend
    ↓
Token + User stored in localStorage
    ↓
Redirect to Dashboard
```

### Login Flow
```
Login.jsx
    ↓ (form submit)
AuthContext.login()
    ↓ (API call)
authService.login()
    ↓ (HTTP POST)
Backend: POST /api/auth/login
    ↓
authController.login()
    ↓
User.findOne() + comparePassword()
    ↓
JWT Token Generated
    ↓
Response to Frontend
    ↓
Token + User stored in localStorage
    ↓
Redirect based on Role
```

### Protected Route Access
```
User clicks protected route
    ↓
ProtectedRoute.jsx checks auth
    ↓
Token exists? → Continue
    ↓
Token sent in header
    ↓
Backend: authMiddleware.authenticate()
    ↓
Verify JWT token
    ↓
Valid? → Attach user to request
    ↓
authorize() checks role
    ↓
Has permission? → Allow access
    ↓
Response returned to frontend
```

---

## 📦 Dependencies

### Backend Dependencies
```json
{
  "bcryptjs": "Password hashing",
  "cors": "Cross-origin requests",
  "dotenv": "Environment variables",
  "express": "Web framework",
  "helmet": "Security headers",
  "jsonwebtoken": "JWT tokens",
  "mongoose": "MongoDB ODM",
  "morgan": "HTTP logging"
}
```

### Frontend Dependencies
```json
{
  "axios": "HTTP client",
  "react": "UI library",
  "react-dom": "React DOM rendering",
  "react-icons": "Icon components",
  "react-router-dom": "Routing"
}
```

---

## 🎨 Component Hierarchy

```
App
├── Router
    ├── AuthProvider
        ├── PublicRoute (Login, SignUp)
        │   ├── Login
        │   └── SignUp
        │
        └── ProtectedRoute
            ├── EmployeeDashboard (role: Employee)
            ├── HRDashboard (role: HR, Admin)
            └── Unauthorized (403)
```

---

## 🔐 Security Layers

```
Request
    ↓
1. CORS Check (app.js)
    ↓
2. Helmet Security Headers
    ↓
3. Request Parsing
    ↓
4. Route Handler
    ↓
5. authenticate() Middleware
    ↓ (verify JWT)
6. authorize() Middleware
    ↓ (check role)
7. Controller Logic
    ↓
8. Model Validation
    ↓
9. Database Operation
    ↓
10. Response Handler
    ↓
Response
```

---

**Last Updated:** January 3, 2026  
**Version:** 1.0.0  
**Status:** Complete ✅
