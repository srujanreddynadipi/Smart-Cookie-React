# SmartCookie Backend Integration Guide

## 🎯 Project Structure
Your SmartCookie project now has both frontend and backend components:

```
smartcookie-react/
├── frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
└── backend/ (Node.js + Express)
    ├── server.js
    ├── package.json
    ├── .env
    ├── database/
    │   └── schema.sql
    └── start.bat/start.sh
```

## 🚀 Quick Start

### 1. Start Backend Server
```bash
# Windows
cd backend
npm install
npm run dev

# Or use the start script
.\start.bat
```

### 2. Start Frontend (if not already running)
```bash
# In the root directory
npm run dev
```

### 3. Access the Application
- **Frontend**: http://localhost:5177 (or whatever port Vite assigns)
- **Backend API**: http://localhost:3001
- **API Health Check**: http://localhost:3001/api/health

## 🔧 Configuration

### Frontend API Mode
In `src/services/pointsService.ts` and `src/pages/LoginPage.tsx`:
```typescript
const USE_REAL_API = false; // Set to true to use backend API
```

### Backend Environment
Configure `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smartcookie
JWT_SECRET=your_secret_key
```

## 📋 Features Integrated

### ✅ Authentication System
- **Student Login**: Multiple methods (Email, Mobile, PRN, Member ID)
- **Teacher Login**: Multiple methods (Email, Mobile, Employee ID, Member ID)
- **JWT Token Authentication**
- **Mock and Real API Support**

### ✅ Points Management
- **Student Points**: Green points, Water points
- **Teacher Points**: Blue points (ThanQ), Water points, Gift points
- **Points Assignment**: Teachers can assign points to students
- **ThanQ Points**: Students can give ThanQ points to teachers
- **Points History**: View transaction logs

### ✅ Data Management
- **Student List**: Teachers can view their students
- **Activities**: Configurable point activities
- **Search**: Find students by name
- **Real-time Updates**: Live point balance updates

### ✅ API Endpoints Available
- `POST /api/auth/student/login` - Student authentication
- `POST /api/auth/teacher/login` - Teacher authentication
- `GET /api/student/points` - Get student points balance
- `GET /api/teacher/points` - Get teacher points balance
- `POST /api/points/assign` - Assign points to students
- `POST /api/thanq/assign` - Assign ThanQ points to teachers
- `GET /api/activities` - Get activity list
- `GET /api/thanq/reasons` - Get ThanQ reasons
- `GET /api/students` - Get student list
- `GET /api/points/logs` - Get points transaction history

## 🔄 Switching Between Mock and Real API

### Mock Mode (Default)
- Uses dummy data for development
- No database required
- Instant testing
- Set `USE_REAL_API = false`

### Real API Mode
- Connects to MySQL database
- Full authentication
- Real data persistence
- Set `USE_REAL_API = true`

## 🗄️ Database Setup

1. **Create Database**:
   ```sql
   CREATE DATABASE smartcookie;
   ```

2. **Import Schema**:
   ```bash
   mysql -u root -p smartcookie < backend/database/schema.sql
   ```

3. **Configure Connection**:
   Update `backend/.env` with your database credentials

## 🧪 Testing

### Test with Mock Data
1. Keep `USE_REAL_API = false`
2. Use demo credentials from login page
3. All features work with sample data

### Test with Real API
1. Set `USE_REAL_API = true`
2. Ensure backend server is running
3. Use real credentials from database

### Sample Demo Credentials
- **Student**: student@smartcookie.in / student123
- **Teacher**: teacher@smartcookie.in / teacher123
- **Admin**: admin@smartcookie.in / admin123

## 🚨 Troubleshooting

### Backend Won't Start
- Check if port 3001 is available
- Verify Node.js installation: `node --version`
- Install dependencies: `npm install`

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE smartcookie;`

### API Calls Failing
- Check if backend server is running on port 3001
- Verify CORS settings in backend
- Check browser console for errors

### Frontend Build Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors
- Verify all imports are correct

## 📝 Next Steps

1. **Setup Database**: Import the schema and configure connection
2. **Add Real Data**: Create actual student and teacher records
3. **Customize Points**: Configure activities and ThanQ reasons
4. **Test Integration**: Switch to real API mode and test features
5. **Deploy**: Set up production environment

## 🔐 Security Notes

- Change JWT secret in production
- Use environment variables for sensitive data
- Implement proper input validation
- Add rate limiting (already included)
- Use HTTPS in production

## 📚 API Documentation

Visit http://localhost:3001/api/health to verify the backend is running.

All API endpoints return JSON responses with this structure:
```json
{
  "status": "success|error",
  "message": "Response message",
  "data": { ... }
}
```

## 🤝 Contributing

1. Make changes to frontend in `src/`
2. Make changes to backend in `backend/`
3. Test both mock and real API modes
4. Update documentation as needed

---

**Happy Coding! 🎉**
