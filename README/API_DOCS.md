# SmartCookie Backend API Documentation

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Response Format

All API responses follow this standard format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors if applicable
  ]
}
```

## API Endpoints

### Authentication Endpoints

#### POST /api/v1/auth/login
**Description**: Universal login for teachers/managers

**Request Body:**
```json
{
  "User_Name": "teacher@example.com",
  "User_Pass": "password123",
  "User_Type": "Email", // "EmployeeID" | "Email" | "Mobile-No" | "MemberID"
  "College_Code": "SCHOOL001",
  "method": "Web",
  "device_type": "web",
  "device_details": "Chrome Browser",
  "platform_OS": "Windows",
  "ip_address": "192.168.1.1",
  "lat": 0,
  "long": 0,
  "country_code": "US"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "employee_id": "EMP001",
      "email": "teacher@example.com",
      "mobile": "1234567890",
      "member_id": "MEM001",
      "name": "John Doe",
      "school_id": "SCHOOL001",
      "role": "teacher"
    }
  }
}
```

#### POST /api/v1/auth/logout
**Description**: Logout current user

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### GET /api/v1/auth/verify
**Description**: Verify JWT token validity

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "employee_id": "EMP001",
      "email": "teacher@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "school_id": "SCHOOL001",
      "role": "teacher",
      "status": "active"
    },
    "token_valid": true
  }
}
```

### Teacher Management Endpoints

#### POST /api/v1/teacher/students
**Description**: Get list of students assigned to teacher

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001",
  "input_id": "0"
}
```

#### POST /api/v1/teacher/points
**Description**: Get teacher's points balance

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001"
}
```

#### POST /api/v1/teacher/subjects
**Description**: Get subjects taught by teacher

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001"
}
```

#### GET /api/v1/teacher/profile
**Description**: Get teacher profile information

**Headers:**
```
Authorization: Bearer <token>
```

### Student Management Endpoints

#### POST /api/v1/student/login
**Description**: Student login with multiple authentication methods

**Request Body:**
```json
{
  "User_Name": "student@example.com",
  "User_Type": "Email", // "Email" | "Mobile-No" | "PRN" | "MemberId"
  "User_Pass": "password123",
  "College_Code": "SCHOOL001",
  "country_code": "US",
  "method": "Web",
  "device_type": "web",
  "device_details": "Chrome Browser",
  "platform_OS": "Windows",
  "ip_address": "192.168.1.1",
  "lat": 0,
  "long": 0,
  "activity": "",
  "entity_sub_type": ""
}
```

#### POST /api/v1/student/profile
**Description**: Get student profile

**Request Body:**
```json
{
  "school_id": "SCHOOL001",
  "std_PRN": "STD001"
}
```

#### POST /api/v1/student/search
**Description**: Search for students

**Request Body:**
```json
{
  "name_key": "john",
  "school_id": "SCHOOL001"
}
```

### Points Management Endpoints

#### POST /api/v1/points/assign-to-manager
**Description**: Assign points to a manager/teacher

**Request Body:**
```json
{
  "activity_id": "ACT001",
  "activity_type": "teaching",
  "Comment": "Excellent performance",
  "User_date": "2024-01-01",
  "entity": "teacher",
  "method_id": "MET001",
  "point_type": "Bluepoint", // "Bluepoint" | "Greenpoint" | "Redpoint"
  "reason": "Outstanding teaching",
  "reward_value": 50,
  "school_id": "SCHOOL001",
  "User_Std_id": "STD001",
  "subject_id": "SUB001",
  "t_id": "EMP001"
}
```

#### POST /api/v1/points/assign-to-employee
**Description**: Assign points to an employee/student

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001",
  "User_Std_id": "STD001",
  "method_id": "MET001",
  "activity_id": "ACT001",
  "subject_id": "SUB001",
  "reward_value": 25,
  "User_date": "2024-01-01",
  "point_type": "Bluepoint",
  "Comment": "Good participation"
}
```

### Activity Management Endpoints

#### POST /api/v1/activity/list
**Description**: Get list of available activities

**Request Body:**
```json
{
  "school_id": "SCHOOL001"
}
```

#### POST /api/v1/activity/thanq-reasons
**Description**: Get list of ThanQ reasons

**Request Body:**
```json
{
  "school_id": "SCHOOL001"
}
```

#### POST /api/v1/activity/assign-thanq
**Description**: Assign ThanQ points

**Request Body:**
```json
{
  "entity": "student",
  "points": 10,
  "school_id": "SCHOOL001",
  "std_PRN": "STD001",
  "t_id": "EMP001",
  "ThanQreason_id": "THQ001"
}
```

### Rewards Management Endpoints

#### POST /api/v1/rewards/list
**Description**: Get list of available soft rewards

**Request Body:**
```json
{
  "user": "Teacher" // "Teacher" | "Student"
}
```

#### POST /api/v1/rewards/purchase-teacher
**Description**: Teacher purchases a soft reward

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001",
  "softreward_id": "REW001"
}
```

### Coupon Management Endpoints

#### POST /api/v1/coupons/list
**Description**: Get list of coupons

**Request Body:**
```json
{
  "cp_stud_id": "STD001",
  "school_id": "SCHOOL001",
  "status": "active" // "active" | "used" | "expired" | "all"
}
```

#### POST /api/v1/coupons/generate-student
**Description**: Generate coupon for student

**Request Body:**
```json
{
  "cp_std_id": "STD001",
  "coupon_point": 100,
  "stud_mem_id": "MEM001",
  "school_id": "SCHOOL001",
  "Points_type": "BluePoints" // "BluePoints" | "GreenPoints" | "RedPoints"
}
```

### Reports & Analytics Endpoints

#### POST /api/v1/reports/manager-list
**Description**: Get list of managers for reporting

**Request Body:**
```json
{
  "school_id": "SCHOOL001",
  "std_dept": "CS",
  "t_emp_pid": "EMP001"
}
```

#### POST /api/v1/reports/student-requests
**Description**: Get list of student point requests

**Request Body:**
```json
{
  "t_id": "EMP001",
  "school_id": "SCHOOL001"
}
```

## Error Codes

- **400 Bad Request**: Invalid request parameters or validation errors
- **401 Unauthorized**: Missing or invalid authentication token
- **403 Forbidden**: Insufficient permissions for the requested operation
- **404 Not Found**: Requested resource not found
- **409 Conflict**: Duplicate entry or conflicting operation
- **500 Internal Server Error**: Server-side error

## Rate Limiting

All API endpoints are rate-limited to 100 requests per 15 minutes per IP address.

## Pagination

For endpoints that return large datasets, pagination is supported:

**Request Parameters:**
```json
{
  "offset": 0,  // Number of records to skip
  "limit": 20   // Number of records to return (max 100)
}
```

**Response Format:**
```json
{
  "success": true,
  "data": {
    "entries": [...],
    "pagination": {
      "total": 150,
      "offset": 0,
      "limit": 20,
      "hasMore": true
    }
  }
}
```

## Testing with cURL

### Login Example
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "User_Name": "teacher@example.com",
    "User_Pass": "password123",
    "User_Type": "Email",
    "College_Code": "SCHOOL001"
  }'
```

### Protected Endpoint Example
```bash
curl -X POST http://localhost:3000/api/v1/teacher/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "t_id": "EMP001",
    "school_id": "SCHOOL001"
  }'
```

## Database Schema Requirements

Ensure your MySQL database has the following key tables:
- `teachers` - Teacher/manager information
- `students` - Student information
- `activities` - Available activities
- `points_transactions` - Point assignment records
- `coupons` - Coupon management
- `soft_rewards` - Rewards catalog
- `login_logs` - Login activity tracking

Refer to the original database schema for complete table structures and relationships.
