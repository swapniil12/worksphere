# 📋 WorkSphere HRMS - Setup Checklist

Use this checklist to ensure everything is set up correctly.

## ✅ Pre-Installation Checklist

### System Requirements
- [ ] Node.js v18+ installed
- [ ] MongoDB v6+ installed (or Docker)
- [ ] Git installed (optional)
- [ ] Code editor (VS Code recommended)

### Verify Installation
```bash
node --version          # Should show v18 or higher
npm --version           # Should show v9 or higher
mongod --version        # Should show v6 or higher
```

---

## ✅ Backend Setup Checklist

### Step 1: Install Dependencies
- [ ] Navigate to backend folder: `cd backend`
- [ ] Run: `npm install`
- [ ] Wait for all packages to install
- [ ] Check for errors in terminal

### Step 2: Environment Configuration
- [ ] `.env` file exists in backend folder
- [ ] MongoDB URI is correct
- [ ] JWT_SECRET is set
- [ ] PORT is set to 5000

### Step 3: Start MongoDB
- [ ] MongoDB service is running
- [ ] Can connect to MongoDB (test with `mongosh`)
- [ ] Database "worksphere" can be created

### Step 4: Start Backend Server
- [ ] Run: `npm run dev`
- [ ] Server starts without errors
- [ ] Shows: "🚀 WorkSphere Server running on port 5000"
- [ ] Shows: "MongoDB Connected: ..."
- [ ] Can access: http://localhost:5000/health

---

## ✅ Frontend Setup Checklist

### Step 1: Install Dependencies
- [ ] Navigate to frontend folder: `cd frontend`
- [ ] Run: `npm install`
- [ ] Wait for all packages to install
- [ ] Check for errors in terminal

### Step 2: Environment Configuration
- [ ] `.env` file exists in frontend folder
- [ ] VITE_API_URL points to http://localhost:5000/api

### Step 3: Start Frontend Server
- [ ] Run: `npm run dev`
- [ ] Server starts without errors
- [ ] Shows: "Local: http://localhost:5173/"
- [ ] Can access: http://localhost:5173

---

## ✅ Application Testing Checklist

### Basic Functionality
- [ ] Frontend loads without errors
- [ ] Can see Sign Up page
- [ ] Can navigate to Login page
- [ ] No console errors in browser

### Sign Up Flow
- [ ] Fill all fields in sign up form
- [ ] Role toggle works (Employee/HR)
- [ ] Password show/hide works
- [ ] Empty form shows validation errors
- [ ] Password mismatch shows error
- [ ] Submit creates account successfully
- [ ] Employee ID is auto-generated
- [ ] Redirected to appropriate dashboard
- [ ] User info displayed on dashboard

### Login Flow
- [ ] Can enter email and password
- [ ] Password show/hide works
- [ ] Wrong credentials show error
- [ ] Correct credentials log in successfully
- [ ] Redirected to appropriate dashboard
- [ ] User info displayed correctly

### Authorization Testing
- [ ] Create Employee account
- [ ] Create HR account
- [ ] Login as Employee
- [ ] Try accessing /hr/dashboard (should redirect to /unauthorized)
- [ ] Login as HR
- [ ] Can access /hr/dashboard
- [ ] Logout works
- [ ] After logout, redirected to login

### Session Management
- [ ] Token stored in localStorage
- [ ] User data stored in localStorage
- [ ] Refresh page maintains login
- [ ] Logout clears localStorage

---

## ✅ Code Quality Checklist

### Backend
- [ ] All files created successfully
- [ ] No syntax errors
- [ ] Models defined correctly
- [ ] Controllers have proper error handling
- [ ] Routes are protected with middleware
- [ ] JWT utilities work correctly

### Frontend
- [ ] All components render without errors
- [ ] Context provides auth state
- [ ] API service configured correctly
- [ ] Routes protected properly
- [ ] UI matches wireframes
- [ ] Responsive on mobile

---

## ✅ Documentation Checklist

- [ ] README.md exists and is complete
- [ ] QUICKSTART.md exists for quick setup
- [ ] API_DOCUMENTATION.md exists
- [ ] SUMMARY.md exists
- [ ] All code has comments where needed
- [ ] Package.json has correct scripts

---

## ✅ Security Checklist

### Backend Security
- [ ] Passwords are hashed
- [ ] JWT secret is secure
- [ ] CORS is configured
- [ ] Helmet.js is active
- [ ] Error messages don't leak sensitive data
- [ ] Input validation exists

### Frontend Security
- [ ] Tokens stored securely
- [ ] Protected routes work
- [ ] No sensitive data in console
- [ ] API calls use HTTPS (in production)

---

## ✅ Performance Checklist

- [ ] Backend starts quickly
- [ ] Frontend builds without warnings
- [ ] API responses are fast (<500ms)
- [ ] UI is smooth and responsive
- [ ] No memory leaks
- [ ] Images optimized (if any)

---

## ✅ Browser Compatibility Checklist

Test in these browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

---

## ✅ Deployment Readiness Checklist

### Before Production
- [ ] Change JWT_SECRET to strong secret
- [ ] Set NODE_ENV=production
- [ ] Use production MongoDB
- [ ] Configure CORS for production domain
- [ ] Set up HTTPS
- [ ] Add rate limiting
- [ ] Set up logging service
- [ ] Configure monitoring
- [ ] Create backup strategy
- [ ] Write deployment documentation

---

## 🐛 Troubleshooting Checklist

### If Backend Won't Start
- [ ] Check MongoDB is running
- [ ] Check port 5000 is available
- [ ] Verify .env file exists
- [ ] Check node_modules installed
- [ ] Look for error messages

### If Frontend Won't Start
- [ ] Check port 5173 is available
- [ ] Verify .env file exists
- [ ] Check node_modules installed
- [ ] Clear browser cache
- [ ] Check console for errors

### If Can't Connect to API
- [ ] Backend is running
- [ ] Frontend .env has correct API URL
- [ ] CORS is configured
- [ ] Network tab shows requests
- [ ] Check for CORS errors

### If Login/Signup Doesn't Work
- [ ] Check browser console
- [ ] Check network requests
- [ ] Verify API is responding
- [ ] Check MongoDB connection
- [ ] Verify credentials are correct

---

## 📊 Final Verification

### Must Pass All These Tests
- [ ] Can create Employee account
- [ ] Can create HR account
- [ ] Can login as Employee
- [ ] Can login as HR
- [ ] Employee cannot access HR routes
- [ ] HR can access HR routes
- [ ] Logout works
- [ ] Token expires after 7 days
- [ ] Password is hashed in database
- [ ] Employee ID is unique

---

## 🎉 Success Criteria

Your setup is complete when:
- ✅ Both servers run without errors
- ✅ Can create accounts
- ✅ Can login
- ✅ Role-based routing works
- ✅ UI looks correct
- ✅ No console errors
- ✅ Database stores data
- ✅ Authentication is secure

---

## 📞 Need Help?

If any checkbox fails:
1. Check the error message
2. Refer to QUICKSTART.md
3. Check README.md troubleshooting section
4. Verify all dependencies installed
5. Restart servers

---

**Remember:** Check off each item as you complete it!

**Target:** 100% completion before moving to Phase 2

**Status:** [ ] Ready for Development / [ ] Ready for Production
