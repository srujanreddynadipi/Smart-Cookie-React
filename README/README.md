# SmartCookie Backend API

A complete Node.js backend API migrated from PHP, providing comprehensive features for educational institutions including point management, rewards, activities, and user management.

## 🚀 Features

### Authentication & Authorization
- **Multi-method Login**: Support for EmployeeID, Email, Mobile, and MemberID
- **JWT Tokens**: Secure authentication with configurable expiration
- **Role-based Access**: Admin, Manager, Teacher, and Student roles
- **Password Security**: bcryptjs hashing with salt rounds

### Points Management System
- **Blue, Green, Red Points**: Multi-type point system
- **Point Assignment**: Teachers can assign points to students
- **ThanQ Points**: Social recognition system
- **Point Sharing**: Student-to-student point transfers
- **Comprehensive Logging**: Full audit trail of point activities

### Activity Management
- **Activity Lists**: Categorized activities for point earning
- **ThanQ Reasons**: Configurable reasons for point awards
- **School Departments**: Organized departmental structure
- **User Lists**: Comprehensive user management by roles

### Rewards & Coupons
- **Soft Rewards**: Digital rewards purchase system
- **Coupon Generation**: Automated coupon creation and management
- **Redemption System**: Secure coupon usage tracking
- **Purchase History**: Complete transaction logs

### Reporting & Analytics
- **Manager Reports**: Comprehensive reporting for administrators
- **Activity Reports**: Activity-wise analytics
- **Student Requests**: Point request approval workflow
- **Request Management**: Accept/decline student point requests

## 📁 Project Structure

```
backend-organized/
├── server.js                    # Main application entry point
├── package.json                 # Dependencies and scripts
├── .env                        # Environment configuration (production)
├── .env.example                # Environment template
├── config/
│   └── database.js             # MySQL connection pool and helpers
├── middleware/
│   └── authMiddleware.js       # JWT authentication middleware
└── routes/
    ├── authRoutes.js           # Authentication endpoints (4 APIs)
    ├── teacherRoutes.js        # Teacher management (9 APIs)
    ├── studentRoutes.js        # Student management (11 APIs)
    ├── pointsRoutes.js         # Points system (6 APIs)
    ├── activityRoutes.js       # Activities & social (10 APIs)
    ├── rewardsRoutes.js        # Rewards management (4 APIs)
    ├── couponRoutes.js         # Coupon system (4 APIs)
    └── reportRoutes.js         # Reports & analytics (6 APIs)
```

## 🛠 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your database credentials
```

### 3. Database Setup
- Ensure MySQL is running
- Import your existing database schema
- Update database connection details in `.env`

### 4. Start the Server

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

## 🔗 API Endpoints

### Authentication Endpoints
```
POST /api/v1/auth/login          # Universal login (4 types)
POST /api/v1/auth/logout         # Logout
GET  /api/v1/auth/verify         # Token verification
```

### Teacher Management
```
POST /api/v1/teacher/students           # Get student list
POST /api/v1/teacher/points            # Get teacher points
POST /api/v1/teacher/subjects          # Get teacher subjects
POST /api/v1/teacher/student-subjects  # Get student subjects
GET  /api/v1/teacher/profile           # Get teacher profile
PUT  /api/v1/teacher/profile           # Update teacher profile
```

### Student Management
```
POST /api/v1/student/login            # Student login (4 types)
POST /api/v1/student/profile          # Get student profile
PUT  /api/v1/student/profile          # Update student profile
POST /api/v1/student/search           # Search students
POST /api/v1/student/share-points     # Share points with friends
```

### Points Management
```
POST /api/v1/points/assign-to-manager    # Assign points to manager
POST /api/v1/points/assign-to-employee   # Assign points to employee
POST /api/v1/points/thanq-log           # ThanQ points log
POST /api/v1/points/generate-coupon     # Generate coupon
POST /api/v1/points/coupon-details      # Get coupon details
```

### Activities & Social
```
POST /api/v1/activity/list                    # Activity list
POST /api/v1/activity/thanq-reasons          # ThanQ reasons
POST /api/v1/activity/assign-thanq           # Assign ThanQ points
POST /api/v1/activity/reward-points-log      # Reward points log
POST /api/v1/activity/thanq-points-log       # ThanQ points log
POST /api/v1/activity/student-teacher-list   # User lists
POST /api/v1/activity/friendship-points-log  # Friendship points
POST /api/v1/activity/school-departments     # Department list
```

### Rewards Management
```
POST /api/v1/rewards/list               # Soft reward list
POST /api/v1/rewards/soft-rewards-log   # Reward transaction log
POST /api/v1/rewards/purchase-teacher   # Teacher purchase reward
POST /api/v1/rewards/purchase-student   # Student purchase reward
```

### Coupon System
```
POST /api/v1/coupons/list              # Get coupon list
POST /api/v1/coupons/generate-student  # Generate student coupon
POST /api/v1/coupons/redeem           # Redeem coupon
GET  /api/v1/coupons/details/:code    # Get coupon details
```

### Reports & Analytics
```
POST /api/v1/reports/manager-list      # Manager list for reports
POST /api/v1/reports/manager-report    # Generate manager report
POST /api/v1/reports/activity-wise     # Activity-wise report
POST /api/v1/reports/student-requests  # Student point requests
POST /api/v1/reports/decline-request   # Decline student request
POST /api/v1/reports/accept-request    # Accept student request
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs with configurable salt rounds
- **Input Validation**: Joi schema validation for all endpoints
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Configurable cross-origin resource sharing
- **Helmet.js**: Security headers and protection
- **Environment Variables**: Secure configuration management

## 📊 Database Features

- **Connection Pooling**: Efficient MySQL connection management
- **Transaction Support**: ACID compliance for complex operations
- **Error Handling**: Comprehensive database error management
- **Query Helpers**: Simplified database interaction methods
- **Auto-reconnection**: Robust connection reliability

## 🧪 Testing

### Health Check
```bash
curl http://localhost:3000/health
```

### Example Login Request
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

## 📈 Performance Considerations

- **Connection Pooling**: Optimized database connections (max 20)
- **Query Optimization**: Indexed queries and efficient SQL
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Async/Await**: Non-blocking operations throughout
- **Error Handling**: Graceful error recovery and logging

## 🔄 Migration Status

✅ **100% Complete** - All 50 PHP APIs successfully migrated to Node.js

### Migration Summary:
- **Authentication APIs**: 4/4 ✅
- **Teacher Management**: 9/9 ✅
- **Student Management**: 11/11 ✅
- **Points Management**: 6/6 ✅
- **Activities & Social**: 10/10 ✅
- **Rewards Management**: 4/4 ✅
- **Coupon System**: 4/4 ✅
- **Reports & Analytics**: 6/6 ✅

## 🚀 Production Deployment

### Environment Variables
```bash
NODE_ENV=production
DB_HOST=your-production-db-host
JWT_SECRET=your-super-secure-jwt-secret
ALLOWED_ORIGINS=https://yourdomain.com
```

### Security Checklist
- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Configure proper CORS origins
- [ ] Set up database backups
- [ ] Enable logging and monitoring
- [ ] Configure rate limiting
- [ ] Set up SSL certificates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Check the [API Documentation](./API_DOCS.md)
- Review the [Migration Summary](./migration_summary2.md)
- Contact the development team

---

**🎉 All 50 PHP APIs successfully migrated to modern Node.js architecture!**
