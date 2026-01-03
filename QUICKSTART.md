# 🚀 Quick Start Guide - WorkSphere HRMS

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Setup Environment Files

### Backend (.env)
```bash
cd backend
copy .env.example .env
```

Edit `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/worksphere
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```bash
cd frontend
copy .env.example .env
```

The default settings should work:
```env
VITE_API_URL=http://localhost:5000/api
```

## Step 3: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
net start MongoDB
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
```

**Or using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Step 4: Run the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✅ Backend running on: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend running on: http://localhost:5173

## Step 5: Test the Application

1. **Open browser**: Navigate to `http://localhost:5173`

2. **Create an account** (Sign Up):
   - Company Name: `TechCorp`
   - Name: `John Doe`
   - Email: `john@test.com`
   - Phone: `1234567890`
   - Role: Select `Employee` or `HR`
   - Password: `Test1234` (or stronger)
   - Confirm Password: `Test1234`

3. **Click "Sign Up"**
   - You'll be redirected to the appropriate dashboard based on your role
   - Employee → `/employee/dashboard`
   - HR → `/hr/dashboard`

4. **Logout and Login**:
   - Click logout
   - Try logging in with your credentials
   - You'll be redirected back to your role-based dashboard

## 🎯 Test Credentials

After signing up, you can use these for testing:

**Employee Account:**
- Email: `employee@test.com`
- Password: `Test1234`

**HR Account:**
- Email: `hr@test.com`
- Password: `Test1234`

## ✅ Verification Checklist

- [ ] Backend server running (port 5000)
- [ ] Frontend server running (port 5173)
- [ ] MongoDB connected successfully
- [ ] Can access signup page
- [ ] Can create new account
- [ ] Employee ID is auto-generated
- [ ] Redirected to correct dashboard after signup
- [ ] Can logout
- [ ] Can login with created credentials
- [ ] Protected routes work (try accessing `/hr/dashboard` as Employee)
- [ ] Role toggle works on signup page
- [ ] Password show/hide works
- [ ] Form validation works (try submitting empty form)

## 🐛 Common Issues

### Issue: "Cannot connect to MongoDB"
**Solution**: Start MongoDB service
```bash
# Check if running
mongosh

# Or start service
# Windows: net start MongoDB
# Linux: sudo systemctl start mongod
```

### Issue: "Port 5000 already in use"
**Solution**: Kill the process or change port
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### Issue: "Module not found"
**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS errors
**Solution**: Make sure both servers are running and check CORS config in backend

## 📁 Project Structure Overview

```
worksphere/
├── backend/           # Node.js + Express API
│   ├── src/
│   │   ├── models/    # MongoDB schemas
│   │   ├── controllers/ # Business logic
│   │   ├── routes/    # API endpoints
│   │   ├── middlewares/ # Auth & validation
│   │   └── utils/     # Helper functions
│   └── package.json
│
└── frontend/          # React + Vite
    ├── src/
    │   ├── pages/     # Page components
    │   ├── context/   # State management
    │   ├── services/  # API calls
    │   └── routes/    # Route protection
    └── package.json
```

## 🎨 UI Preview

### Sign Up Page
- Beautiful teal gradient sidebar
- Feature showcase cards
- Company name with upload icon
- Role toggle (Employee/HR)
- Password strength indication

### Login Page  
- Dashboard statistics preview
- Email and password fields
- Forgot password link
- OAuth buttons (Google, GitHub)
- Terms & Privacy links

### Dashboard
- Role-based content
- User information display
- Logout functionality
- Clean, modern design

## 🔐 Security Features Implemented

✅ JWT authentication
✅ Password hashing with bcrypt
✅ Role-based access control
✅ Protected routes
✅ Input validation
✅ CORS protection
✅ Security headers with Helmet
✅ Error handling

## 📡 API Endpoints Available

- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

## 🎓 Next Steps

After successful setup:

1. ✅ Test all authentication flows
2. ✅ Verify role-based routing
3. ✅ Test protected routes
4. 📚 Read full README.md for detailed documentation
5. 🚀 Start building additional features

## 💡 Tips

- Keep both terminals open while developing
- Backend auto-reloads on file changes (nodemon)
- Frontend auto-reloads on save (Vite HMR)
- Check browser console for errors
- Check terminal logs for backend errors
- Use MongoDB Compass to view database

## 📞 Need Help?

Check the full [README.md](README.md) for:
- Detailed API documentation
- Architecture explanation
- Troubleshooting guide
- Development guidelines

---

Happy Coding! 🎉
