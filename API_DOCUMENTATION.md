# API Documentation - WorkSphere HRMS

Base URL: `http://localhost:5000/api`

## Authentication Endpoints

### 1. Sign Up (Register New User)

Creates a new user account. In production, this should be restricted to Admin/HR only.

**Endpoint:** `POST /api/auth/signup`

**Access:** Public (to be restricted in production)

**Request Body:**
```json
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

**Validation Rules:**
- All fields are required
- Email must be valid format
- Password minimum 8 characters
- Password and confirmPassword must match
- Role must be "Employee" or "HR"
- Email must be unique

**Success Response (201):**
```json
{
  "success": true,
  "message": "Account created successfully. Please check your email to verify your account.",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "employeeId": "TEC JD2026001",
      "name": "John Doe",
      "email": "john.doe@techcorp.com",
      "phone": "+1234567890",
      "role": "Employee",
      "companyName": "TechCorp",
      "emailVerified": false,
      "isFirstLogin": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Email already registered."
}
```

---

### 2. Login

Authenticates user and returns JWT token.

**Endpoint:** `POST /api/auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john.doe@techcorp.com",
  "password": "SecurePass123!"
}
```

**Validation Rules:**
- Email is required
- Password is required

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "employeeId": "TEC JD2026001",
      "name": "John Doe",
      "email": "john.doe@techcorp.com",
      "phone": "+1234567890",
      "role": "Employee",
      "companyName": "TechCorp",
      "emailVerified": false,
      "isFirstLogin": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password."
}
```

---

### 3. Get Current User

Retrieves authenticated user's profile.

**Endpoint:** `GET /api/auth/me`

**Access:** Private (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User profile retrieved.",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "employeeId": "TEC JD2026001",
      "name": "John Doe",
      "email": "john.doe@techcorp.com",
      "phone": "+1234567890",
      "role": "Employee",
      "companyName": "TechCorp",
      "emailVerified": false,
      "isFirstLogin": true,
      "createdAt": "2026-01-03T10:00:00.000Z",
      "updatedAt": "2026-01-03T10:00:00.000Z"
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

---

### 4. Verify Email

Verifies user's email address using verification token.

**Endpoint:** `POST /api/auth/verify-email`

**Access:** Public

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Email verified successfully.",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "email": "john.doe@techcorp.com",
      "emailVerified": true
    }
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Invalid or expired verification token."
}
```

---

### 5. Change Password

Changes user's password. Requires current password verification.

**Endpoint:** `POST /api/auth/change-password`

**Access:** Private (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "currentPassword": "SecurePass123!",
  "newPassword": "NewSecurePass456!",
  "confirmNewPassword": "NewSecurePass456!"
}
```

**Validation Rules:**
- All fields are required
- Current password must be correct
- New password minimum 8 characters
- New passwords must match
- Sets `isFirstLogin` to false

**Success Response (200):**
```json
{
  "success": true,
  "message": "Password changed successfully."
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Current password is incorrect."
}
```

---

### 6. Logout

Logs out user (client-side token removal).

**Endpoint:** `POST /api/auth/logout`

**Access:** Private (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logout successful."
}
```

---

## Error Response Format

All errors follow this structure:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (authentication failed) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Internal Server Error |

## Authentication Flow

### Sign Up Flow
1. User fills signup form
2. Frontend sends POST to `/api/auth/signup`
3. Backend validates input
4. Backend generates Employee ID
5. Backend creates user in database
6. Backend generates JWT token
7. Backend sends verification email (optional)
8. Frontend stores token and user data
9. Frontend redirects to role-based dashboard

### Login Flow
1. User enters email and password
2. Frontend sends POST to `/api/auth/login`
3. Backend validates credentials
4. Backend generates JWT token
5. Frontend stores token and user data
6. Frontend redirects based on user role

### Authorization Flow
1. User tries to access protected route
2. Frontend includes JWT in Authorization header
3. Backend verifies token
4. Backend checks user role
5. Backend allows or denies access

## JWT Token Structure

### Token Payload
```json
{
  "userId": "65a1b2c3d4e5f6a7b8c9d0e1",
  "role": "Employee",
  "employeeId": "TEC JD2026001",
  "iat": 1704276000,
  "exp": 1704881000
}
```

### Token Usage
Include in request headers:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Employee ID Format

Format: `[CompanyCode][Initials][Year][Serial]`

**Generation Algorithm:**
1. Extract first 3 letters of company name (uppercase)
2. Extract first initial and last initial from name (uppercase)
3. Get current year (4 digits)
4. Find highest serial number for this year
5. Increment serial number
6. Pad serial to 3 digits with leading zeros

**Examples:**
- Company: "TechCorp", Name: "John Doe", Year: 2026
- Result: `TEC JD2026001`

- Company: "Acme Inc", Name: "Jane Smith", Year: 2026
- Result: `ACM JS2026001`

## Role-Based Access Control

### Employee Role
- Can access: `/employee/*` routes
- Cannot access: `/hr/*`, `/admin/*` routes

### HR Role
- Can access: `/hr/*`, `/employee/*` routes
- Cannot access: `/admin/*` routes (unless also Admin)

### Admin Role
- Can access: All routes
- Full system control

## Request Examples (cURL)

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "TechCorp",
    "name": "John Doe",
    "email": "john@test.com",
    "phone": "1234567890",
    "role": "Employee",
    "password": "Test1234",
    "confirmPassword": "Test1234"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@test.com",
    "password": "Test1234"
  }'
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Change Password
```bash
curl -X POST http://localhost:5000/api/auth/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "currentPassword": "Test1234",
    "newPassword": "NewPass5678",
    "confirmNewPassword": "NewPass5678"
  }'
```

## Rate Limiting

**Current Status:** Not implemented (recommended for production)

**Recommended Limits:**
- Auth endpoints: 5 requests per minute
- General endpoints: 100 requests per minute

## Security Headers

The API includes these security headers via Helmet.js:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (in production)

## CORS Configuration

**Allowed Origins:** `http://localhost:5173` (development)

**Allowed Methods:** GET, POST, PUT, DELETE, PATCH

**Allowed Headers:** Content-Type, Authorization

## Testing with Postman

1. Import this collection structure
2. Set base URL variable: `{{base_url}}` = `http://localhost:5000/api`
3. Create requests for each endpoint
4. Use environment variables for token storage

### Postman Environment Variables
```json
{
  "base_url": "http://localhost:5000/api",
  "token": "{{token}}",
  "user_id": "{{user_id}}"
}
```

---

## Future API Endpoints (Planned)

### Employee Management
- `GET /api/employees` - List all employees (HR/Admin)
- `GET /api/employees/:id` - Get employee details
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee (Admin)

### Attendance
- `POST /api/attendance/check-in` - Check in
- `POST /api/attendance/check-out` - Check out
- `GET /api/attendance/my-records` - Get own attendance
- `GET /api/attendance/all` - Get all attendance (HR/Admin)

### Leave Management
- `POST /api/leave/apply` - Apply for leave
- `GET /api/leave/my-requests` - Get own leave requests
- `GET /api/leave/all` - Get all leave requests (HR/Admin)
- `PUT /api/leave/:id/approve` - Approve leave (HR/Admin)
- `PUT /api/leave/:id/reject` - Reject leave (HR/Admin)

### Payroll
- `GET /api/payroll/my-payslips` - Get own payslips
- `GET /api/payroll/all` - Get all payroll (HR/Admin)
- `POST /api/payroll/generate` - Generate payroll (Admin)

---

**Last Updated:** January 3, 2026
**API Version:** 1.0.0
**Documentation Status:** Complete for Phase 1 (Authentication)
