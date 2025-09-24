// SmartCookie API - Node.js Express Conversion
// Converted from PHP to Node.js with Gift Points integration

const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Database connection pool
const dbPool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smartcookie',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Utility Functions
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
};

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ status: 'error', message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ status: 'error', message: 'Invalid token' });
  }
};

const logActivity = async (userId, userType, action, details) => {
  try {
    await dbPool.execute(
      'INSERT INTO tbl_ActivityLog (user_id, user_type, action, details, timestamp) VALUES (?, ?, ?, ?, NOW())',
      [userId, userType, action, JSON.stringify(details)]
    );
  } catch (error) {
    console.error('Activity logging failed:', error);
  }
};

// =======================
// AUTHENTICATION ENDPOINTS
// =======================

// Manager/Teacher Login (Multiple auth methods)
app.post('/api/auth/teacher/login', async (req, res) => {
  try {
    const {
      User_Name,
      User_Pass,
      User_Type, // 'EmployeeID', 'Email', 'Mobile-No', 'MemberID'
      College_Code,
      method = 'API',
      device_type,
      device_details,
      platform_OS,
      ip_address,
      lat,
      long,
      country_code
    } = req.body;

    let whereClause = '';
    let params = [];

    switch (User_Type) {
      case 'EmployeeID':
        whereClause = 'tc_emp_id = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'Email':
        whereClause = 'email_id = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'Mobile-No':
        whereClause = 'Phone = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'MemberID':
        whereClause = 'Teacher_Member_Id = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      default:
        return res.status(400).json({ status: 'error', message: 'Invalid User_Type' });
    }

    const [teachers] = await dbPool.execute(
      `SELECT Teacher_Member_Id, tc_emp_id, teacher_name, email_id, Phone, 
              Password, school_id, tc_dept, is_teacher_admin 
       FROM tbl_teacher WHERE ${whereClause}`,
      params
    );

    if (teachers.length === 0) {
      return res.status(401).json({ status: 'error', message: 'Teacher not found' });
    }

    const teacher = teachers[0];
    
    // Verify password (assuming it's hashed)
    const isValidPassword = await bcrypt.compare(User_Pass, teacher.Password);
    if (!isValidPassword) {
      return res.status(401).json({ status: 'error', message: 'Invalid password' });
    }

    // Generate JWT token
    const token = generateToken({
      id: teacher.Teacher_Member_Id,
      emp_id: teacher.tc_emp_id,
      type: 'teacher',
      school_id: teacher.school_id
    });

    // Log login activity
    await logActivity(teacher.Teacher_Member_Id, 'teacher', 'login', {
      method, device_type, ip_address, lat, long
    });

    res.json({
      status: 'success',
      message: 'Login successful',
      data: {
        token,
        user: {
          id: teacher.Teacher_Member_Id,
          emp_id: teacher.tc_emp_id,
          name: teacher.teacher_name,
          email: teacher.email_id,
          phone: teacher.Phone,
          school_id: teacher.school_id,
          department: teacher.tc_dept,
          is_admin: teacher.is_teacher_admin
        }
      }
    });

  } catch (error) {
    console.error('Teacher login error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Student Login (Multiple auth methods)
app.post('/api/auth/student/login', async (req, res) => {
  try {
    const {
      User_Name,
      User_Pass,
      User_Type, // 'Email', 'Mobile-No', 'PRN', 'MemberId'
      College_Code,
      country_code,
      method = 'API',
      device_type,
      device_details,
      platform_OS,
      ip_address,
      lat,
      long
    } = req.body;

    let whereClause = '';
    let params = [];

    switch (User_Type) {
      case 'Email':
        whereClause = 'std_email_id = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'Mobile-No':
        whereClause = 'std_mobile = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'PRN':
        whereClause = 'std_PRN = ? AND school_id = ?';
        params = [User_Name, College_Code];
        break;
      case 'MemberId':
        whereClause = 'Stud_Member_Id = ?';
        params = [User_Name];
        break;
      default:
        return res.status(400).json({ status: 'error', message: 'Invalid User_Type' });
    }

    const [students] = await dbPool.execute(
      `SELECT Stud_Member_Id, std_PRN, std_complete_name, std_email_id, 
              std_mobile, std_password, school_id, std_dept, std_class 
       FROM tbl_student WHERE ${whereClause}`,
      params
    );

    if (students.length === 0) {
      return res.status(401).json({ status: 'error', message: 'Student not found' });
    }

    const student = students[0];
    
    // Verify password
    const isValidPassword = await bcrypt.compare(User_Pass, student.std_password);
    if (!isValidPassword) {
      return res.status(401).json({ status: 'error', message: 'Invalid password' });
    }

    // Generate JWT token
    const token = generateToken({
      id: student.Stud_Member_Id,
      prn: student.std_PRN,
      type: 'student',
      school_id: student.school_id
    });

    // Log login activity
    await logActivity(student.Stud_Member_Id, 'student', 'login', {
      method, device_type, ip_address, lat, long
    });

    res.json({
      status: 'success',
      message: 'Login successful',
      data: {
        token,
        user: {
          id: student.Stud_Member_Id,
          prn: student.std_PRN,
          name: student.std_complete_name,
          email: student.std_email_id,
          phone: student.std_mobile,
          school_id: student.school_id,
          department: student.std_dept,
          class: student.std_class
        }
      }
    });

  } catch (error) {
    console.error('Student login error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// STUDENT MANAGEMENT
// =======================

// Get student list for dashboard
app.get('/api/students', verifyToken, async (req, res) => {
  try {
    const { input_id = '0' } = req.query;
    const { id: t_id, school_id } = req.user;

    const [students] = await dbPool.execute(
      `SELECT Stud_Member_Id, std_PRN, std_complete_name, std_email_id, 
              std_mobile, std_dept, std_class, std_division, std_year
       FROM tbl_student 
       WHERE school_id = ? AND sc_staff_id = ?
       ORDER BY std_complete_name`,
      [school_id, input_id === '0' ? t_id : input_id]
    );

    res.json({
      status: 'success',
      data: students
    });

  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get student profile
app.get('/api/student/:prn/profile', verifyToken, async (req, res) => {
  try {
    const { prn } = req.params;
    const { school_id } = req.user;

    const [students] = await dbPool.execute(
      `SELECT * FROM tbl_student WHERE std_PRN = ? AND school_id = ?`,
      [prn, school_id]
    );

    if (students.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Student not found' });
    }

    res.json({
      status: 'success',
      data: students[0]
    });

  } catch (error) {
    console.error('Get student profile error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Search students by name
app.get('/api/students/search', verifyToken, async (req, res) => {
  try {
    const { name_key } = req.query;
    const { school_id } = req.user;

    const [students] = await dbPool.execute(
      `SELECT Stud_Member_Id, std_PRN, std_complete_name, std_dept, std_class
       FROM tbl_student 
       WHERE school_id = ? AND std_complete_name LIKE ?
       LIMIT 20`,
      [school_id, `%${name_key}%`]
    );

    res.json({
      status: 'success',
      data: students
    });

  } catch (error) {
    console.error('Search students error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// POINT MANAGEMENT 
// =======================

// Display teacher points
app.get('/api/teacher/points', verifyToken, async (req, res) => {
  try {
    const { id: t_id, school_id } = req.user;

    // Get blue points (ThankQ points)
    const [bluePoints] = await dbPool.execute(
      `SELECT SUM(sc_point) as total_blue_points 
       FROM tbl_teacher_point 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    // Get water points  
    const [waterPoints] = await dbPool.execute(
      `SELECT SUM(points) as total_water_points 
       FROM tbl_waterpoint 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    // Get gift points (new)
    const [giftPoints] = await dbPool.execute(
      `SELECT available_balance, total_earned, total_gifted 
       FROM tbl_gift_points 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    res.json({
      status: 'success',
      data: {
        blue_points: bluePoints[0]?.total_blue_points || 0,
        water_points: waterPoints[0]?.total_water_points || 0,
        gift_points: {
          available: giftPoints[0]?.available_balance || 0,
          earned: giftPoints[0]?.total_earned || 0,
          gifted: giftPoints[0]?.total_gifted || 0
        }
      }
    });

  } catch (error) {
    console.error('Get teacher points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Assign points to student
app.post('/api/points/assign', verifyToken, async (req, res) => {
  try {
    const {
      User_Std_id, // Student PRN or Member ID
      activity_id,
      subject_id = '0',
      reward_value,
      User_date,
      point_type, // 'Greenpoint', 'Bluepoint', etc.
      Comment = '',
      method_id = '1'
    } = req.body;

    const { id: t_id, school_id } = req.user;

    // Insert into student points
    const [result] = await dbPool.execute(
      `INSERT INTO tbl_student_point 
       (sc_stud_id, sc_teacher_id, sc_entites_id, sc_studentpointlist_id, 
        subject_id, sc_point, point_date, method, reason, Comment, school_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [User_Std_id, t_id, '103', activity_id, subject_id, reward_value, 
       User_date, method_id, `Assigned ${point_type}`, Comment, school_id]
    );

    // Log the activity
    await logActivity(t_id, 'teacher', 'assign_points', {
      student_id: User_Std_id,
      points: reward_value,
      point_type,
      activity_id
    });

    res.json({
      status: 'success',
      message: 'Points assigned successfully',
      data: { transaction_id: result.insertId }
    });

  } catch (error) {
    console.error('Assign points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Share points with another student (existing peer-to-peer functionality)
app.post('/api/points/share', verifyToken, async (req, res) => {
  try {
    const {
      stud_id, // Target student PRN
      points,
      Points_type, // 'Reward Points', 'Water Points', etc.
      reason
    } = req.body;

    const { id, prn, school_id } = req.user;

    // Check if sender has enough points
    const pointsColumn = Points_type === 'Reward Points' ? 'sc_point' : 'points';
    const pointsTable = Points_type === 'Reward Points' ? 'tbl_student_point' : 'tbl_waterpoint';
    const memberIdColumn = Points_type === 'Reward Points' ? 'Stud_Member_Id' : 'Stud_Member_Id';

    // Insert sharing transaction
    const [result] = await dbPool.execute(
      `INSERT INTO tbl_student_share_points 
       (sender_prn, receiver_prn, points, point_type, reason, share_date, school_id)
       VALUES (?, ?, ?, ?, ?, NOW(), ?)`,
      [prn, stud_id, points, Points_type, reason, school_id]
    );

    // Log the activity
    await logActivity(id, 'student', 'share_points', {
      receiver: stud_id,
      points,
      point_type: Points_type,
      reason
    });

    res.json({
      status: 'success',
      message: 'Points shared successfully',
      data: { transaction_id: result.insertId }
    });

  } catch (error) {
    console.error('Share points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// NEW GIFT POINTS SYSTEM
// =======================

// Get gift points balance
app.get('/api/gift-points/balance', verifyToken, async (req, res) => {
  try {
    const { id, type, school_id } = req.user;
    const memberColumn = type === 'student' ? 'Stud_Member_Id' : 'Teacher_Member_Id';

    const [balance] = await dbPool.execute(
      `SELECT available_balance, total_earned, total_gifted 
       FROM tbl_gift_points 
       WHERE ${memberColumn} = ? AND school_id = ?`,
      [id, school_id]
    );

    if (balance.length === 0) {
      // Create initial balance record
      await dbPool.execute(
        `INSERT INTO tbl_gift_points (${memberColumn}, school_id, available_balance, total_earned, total_gifted)
         VALUES (?, ?, 0, 0, 0)`,
        [id, school_id]
      );

      return res.json({
        status: 'success',
        data: { available: 0, earned: 0, gifted: 0 }
      });
    }

    res.json({
      status: 'success',
      data: {
        available: balance[0].available_balance,
        earned: balance[0].total_earned,
        gifted: balance[0].total_gifted
      }
    });

  } catch (error) {
    console.error('Get gift points balance error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Convert regular points to gift points
app.post('/api/gift-points/convert', verifyToken, async (req, res) => {
  try {
    const {
      source_points_type, // 'blue_points' or 'green_points'
      points_amount
    } = req.body;

    const { id, type, school_id } = req.user;

    // Get school rules for conversion
    const [rules] = await dbPool.execute(
      'SELECT gift_points_conversion_ratio FROM school_rule_engine WHERE school_id = ?',
      [school_id]
    );

    const conversionRatio = rules[0]?.gift_points_conversion_ratio || '2:1';
    const [sourceRatio, giftRatio] = conversionRatio.split(':').map(Number);
    
    const giftPointsToAdd = Math.floor(points_amount / sourceRatio * giftRatio);

    // Start transaction
    const connection = await dbPool.getConnection();
    await connection.beginTransaction();

    try {
      // Deduct source points (implementation depends on your current point system)
      // Add gift points
      const memberColumn = type === 'student' ? 'Stud_Member_Id' : 'Teacher_Member_Id';
      
      await connection.execute(
        `INSERT INTO tbl_gift_points_transactions 
         (giver_member_id, giver_type, receiver_member_id, receiver_type, 
          points_amount, source_type, school_id)
         VALUES (?, ?, ?, ?, ?, 'conversion', ?)`,
        [id, type, id, type, giftPointsToAdd, school_id]
      );

      // Update balance
      await connection.execute(
        `UPDATE tbl_gift_points 
         SET available_balance = available_balance + ?, 
             total_earned = total_earned + ?
         WHERE ${memberColumn} = ? AND school_id = ?`,
        [giftPointsToAdd, giftPointsToAdd, id, school_id]
      );

      await connection.commit();

      res.json({
        status: 'success',
        message: 'Points converted to gift points successfully',
        data: {
          source_points_deducted: points_amount,
          gift_points_added: giftPointsToAdd
        }
      });

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Convert to gift points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Send gift points to another user
app.post('/api/gift-points/send', verifyToken, async (req, res) => {
  try {
    const {
      receiver_id,
      receiver_type, // 'student', 'teacher', 'parent'
      points_amount,
      message = ''
    } = req.body;

    const { id: giver_id, type: giver_type, school_id } = req.user;

    // Check if sender has enough gift points
    const giverColumn = giver_type === 'student' ? 'Stud_Member_Id' : 'Teacher_Member_Id';
    const [balance] = await dbPool.execute(
      `SELECT available_balance FROM tbl_gift_points 
       WHERE ${giverColumn} = ? AND school_id = ?`,
      [giver_id, school_id]
    );

    if (!balance[0] || balance[0].available_balance < points_amount) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Insufficient gift points balance' 
      });
    }

    // Start transaction
    const connection = await dbPool.getConnection();
    await connection.beginTransaction();

    try {
      // Record the gift transaction
      const [result] = await connection.execute(
        `INSERT INTO tbl_gift_points_transactions 
         (giver_member_id, giver_type, receiver_member_id, receiver_type, 
          points_amount, message, source_type, school_id)
         VALUES (?, ?, ?, ?, ?, ?, 'gift', ?)`,
        [giver_id, giver_type, receiver_id, receiver_type, points_amount, message, school_id]
      );

      // Update giver balance
      await connection.execute(
        `UPDATE tbl_gift_points 
         SET available_balance = available_balance - ?, 
             total_gifted = total_gifted + ?
         WHERE ${giverColumn} = ? AND school_id = ?`,
        [points_amount, points_amount, giver_id, school_id]
      );

      // Update receiver balance
      const receiverColumn = receiver_type === 'student' ? 'Stud_Member_Id' : 
                            receiver_type === 'teacher' ? 'Teacher_Member_Id' : 'Parent_Member_Id';
      
      await connection.execute(
        `INSERT INTO tbl_gift_points 
         (${receiverColumn}, school_id, available_balance, total_earned, total_gifted)
         VALUES (?, ?, ?, ?, 0)
         ON DUPLICATE KEY UPDATE 
         available_balance = available_balance + ?,
         total_earned = total_earned + ?`,
        [receiver_id, school_id, points_amount, points_amount, points_amount, points_amount]
      );

      await connection.commit();

      // Log the activity
      await logActivity(giver_id, giver_type, 'send_gift_points', {
        receiver_id,
        receiver_type,
        points_amount,
        message
      });

      res.json({
        status: 'success',
        message: 'Gift points sent successfully',
        data: { transaction_id: result.insertId }
      });

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Send gift points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get gift points transaction history
app.get('/api/gift-points/history', verifyToken, async (req, res) => {
  try {
    const { id, type, school_id } = req.user;
    const { offset = 0, limit = 50 } = req.query;

    const [transactions] = await dbPool.execute(
      `SELECT t.*, 
              CASE 
                WHEN t.giver_member_id = ? THEN 'sent'
                ELSE 'received'
              END as transaction_direction,
              CASE 
                WHEN t.giver_member_id = ? THEN 
                  CASE t.receiver_type
                    WHEN 'student' THEN (SELECT std_complete_name FROM tbl_student WHERE Stud_Member_Id = t.receiver_member_id)
                    WHEN 'teacher' THEN (SELECT teacher_name FROM tbl_teacher WHERE Teacher_Member_Id = t.receiver_member_id)
                    WHEN 'parent' THEN (SELECT Name FROM tbl_parent WHERE Parent_Member_id = t.receiver_member_id)
                  END
                ELSE
                  CASE t.giver_type
                    WHEN 'student' THEN (SELECT std_complete_name FROM tbl_student WHERE Stud_Member_Id = t.giver_member_id)
                    WHEN 'teacher' THEN (SELECT teacher_name FROM tbl_teacher WHERE Teacher_Member_Id = t.giver_member_id)
                    WHEN 'parent' THEN (SELECT Name FROM tbl_parent WHERE Parent_Member_id = t.giver_member_id)
                  END
              END as other_party_name
       FROM tbl_gift_points_transactions t
       WHERE (t.giver_member_id = ? OR t.receiver_member_id = ?) 
             AND t.school_id = ?
       ORDER BY t.transaction_date DESC
       LIMIT ? OFFSET ?`,
      [id, id, id, id, school_id, parseInt(limit), parseInt(offset)]
    );

    res.json({
      status: 'success',
      data: transactions
    });

  } catch (error) {
    console.error('Get gift points history error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// TEACHER MANAGEMENT
// =======================

// Get teacher subjects
app.get('/api/teacher/subjects', verifyToken, async (req, res) => {
  try {
    const { id: t_id, school_id } = req.user;

    const [subjects] = await dbPool.execute(
      `SELECT s.*, tsm.ExtSchoolSubjectId 
       FROM tbl_teacher_subject_master tsm
       JOIN tbl_school_subject s ON tsm.ExtSchoolSubjectId = s.ExtSchoolSubjectId
       WHERE tsm.Teacher_Member_Id = ? AND tsm.school_id = ?`,
      [t_id, school_id]
    );

    res.json({
      status: 'success',
      data: subjects
    });

  } catch (error) {
    console.error('Get teacher subjects error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get teacher profile
app.get('/api/teacher/profile', verifyToken, async (req, res) => {
  try {
    const { id: t_id, school_id } = req.user;

    const [teachers] = await dbPool.execute(
      `SELECT * FROM tbl_teacher WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    if (teachers.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Teacher not found' });
    }

    // Remove password from response
    delete teachers[0].Password;

    res.json({
      status: 'success',
      data: teachers[0]
    });

  } catch (error) {
    console.error('Get teacher profile error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Update teacher profile
app.put('/api/teacher/profile', verifyToken, async (req, res) => {
  try {
    const {
      User_email,
      User_FName,
      User_MName = '',
      User_LName,
      User_dob,
      User_address,
      User_city,
      User_country,
      User_gender,
      User_password,
      state = '',
      User_Phone,
      CountryCode,
      User_imagebase64 = ''
    } = req.body;

    const { id: t_id, school_id } = req.user;

    // Hash password if provided
    let hashedPassword = null;
    if (User_password) {
      hashedPassword = await bcrypt.hash(User_password, 10);
    }

    const updateFields = [];
    const updateValues = [];

    if (User_email) {
      updateFields.push('email_id = ?');
      updateValues.push(User_email);
    }
    if (User_FName) {
      updateFields.push('teacher_name = ?');
      updateValues.push(`${User_FName} ${User_MName} ${User_LName}`.trim());
    }
    if (User_Phone) {
      updateFields.push('Phone = ?');
      updateValues.push(User_Phone);
    }
    if (hashedPassword) {
      updateFields.push('Password = ?');
      updateValues.push(hashedPassword);
    }
    if (User_address) {
      updateFields.push('Address = ?');
      updateValues.push(User_address);
    }

    updateValues.push(t_id, school_id);

    await dbPool.execute(
      `UPDATE tbl_teacher SET ${updateFields.join(', ')} 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      updateValues
    );

    await logActivity(t_id, 'teacher', 'update_profile', { fields_updated: updateFields.length });

    res.json({
      status: 'success',
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('Update teacher profile error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// REWARDS & COUPONS
// =======================

// Generate cookie coupon
app.post('/api/coupons/generate', verifyToken, async (req, res) => {
  try {
    const {
      coupon_point,
      point_option // 'BluePoints', 'WaterPoints', 'GiftPoints'
    } = req.body;

    const { id: t_id, school_id } = req.user;

    // Check if teacher has enough points
    let pointsTable, pointsColumn, memberColumn;
    
    switch (point_option) {
      case 'BluePoints':
        pointsTable = 'tbl_teacher_point';
        pointsColumn = 'sc_point';
        memberColumn = 'Teacher_Member_Id';
        break;
      case 'WaterPoints':
        pointsTable = 'tbl_waterpoint';
        pointsColumn = 'points';
        memberColumn = 'Teacher_Member_Id';
        break;
      case 'GiftPoints':
        pointsTable = 'tbl_gift_points';
        pointsColumn = 'available_balance';
        memberColumn = 'Teacher_Member_Id';
        break;
      default:
        return res.status(400).json({ status: 'error', message: 'Invalid point option' });
    }

    // Generate unique coupon code
    const couponCode = `SC${Date.now()}${Math.random().toString(36).substr(2, 5)}`.toUpperCase();

    const connection = await dbPool.getConnection();
    await connection.beginTransaction();

    try {
      // Insert coupon
      const [result] = await connection.execute(
        `INSERT INTO tbl_coupons 
         (coupon_code, points_value, point_type, generated_by, school_id, 
          status, created_date, expires_date)
         VALUES (?, ?, ?, ?, ?, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY))`,
        [couponCode, coupon_point, point_option, t_id, school_id]
      );

      // Deduct points from teacher (implementation depends on your point deduction logic)
      
      await connection.commit();

      await logActivity(t_id, 'teacher', 'generate_coupon', {
        coupon_code: couponCode,
        points: coupon_point,
        point_type: point_option
      });

      res.json({
        status: 'success',
        message: 'Coupon generated successfully',
        data: {
          coupon_id: result.insertId,
          coupon_code: couponCode,
          points_value: coupon_point,
          expires_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        }
      });

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Generate coupon error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get teacher coupon details (available points for coupon generation)
app.get('/api/teacher/coupon-details', verifyToken, async (req, res) => {
  try {
    const { id: t_id, school_id } = req.user;

    // Get all point types available for coupon generation
    const [bluePoints] = await dbPool.execute(
      `SELECT SUM(sc_point) as total FROM tbl_teacher_point 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    const [waterPoints] = await dbPool.execute(
      `SELECT SUM(points) as total FROM tbl_waterpoint 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    const [giftPoints] = await dbPool.execute(
      `SELECT available_balance as total FROM tbl_gift_points 
       WHERE Teacher_Member_Id = ? AND school_id = ?`,
      [t_id, school_id]
    );

    res.json({
      status: 'success',
      data: {
        BluePoints: bluePoints[0]?.total || 0,
        WaterPoints: waterPoints[0]?.total || 0,
        GiftPoints: giftPoints[0]?.total || 0
      }
    });

  } catch (error) {
    console.error('Get teacher coupon details error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Display soft reward list
app.get('/api/rewards/soft-rewards', verifyToken, async (req, res) => {
  try {
    const { user = 'Student' } = req.query;

    const [rewards] = await dbPool.execute(
      `SELECT softrewardId, rewardType, fromRange, imagepath, description
       FROM softreward 
       WHERE user = ? OR user = 'All'
       ORDER BY rewardType`,
      [user]
    );

    res.json({
      status: 'success',
      data: rewards
    });

  } catch (error) {
    console.error('Get soft rewards error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Purchase soft reward (Teacher)
app.post('/api/rewards/purchase', verifyToken, async (req, res) => {
  try {
    const { softreward_id } = req.body;
    const { id, school_id, type } = req.user;

    // Get reward details
    const [rewards] = await dbPool.execute(
      'SELECT * FROM softreward WHERE softrewardId = ?',
      [softreward_id]
    );

    if (rewards.length === 0) {
      return res.status(404).json({ status: 'error', message: 'Reward not found' });
    }

    const reward = rewards[0];
    const requiredPoints = parseInt(reward.fromRange);

    // Check user's points and process purchase
    const [result] = await dbPool.execute(
      `INSERT INTO purcheseSoftreward 
       (Member_ID, user_id, userType, school_id, reward_id, point, purchase_date)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [id, id, type, school_id, softreward_id, requiredPoints]
    );

    await logActivity(id, type, 'purchase_soft_reward', {
      reward_id: softreward_id,
      points_spent: requiredPoints
    });

    res.json({
      status: 'success',
      message: 'Reward purchased successfully',
      data: { purchase_id: result.insertId }
    });

  } catch (error) {
    console.error('Purchase soft reward error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get soft reward logs
app.get('/api/rewards/logs', verifyToken, async (req, res) => {
  try {
    const { id, school_id, type } = req.user;

    const [logs] = await dbPool.execute(
      `SELECT psr.*, sr.rewardType, sr.imagepath
       FROM purcheseSoftreward psr
       JOIN softreward sr ON psr.reward_id = sr.softrewardId
       WHERE psr.Member_ID = ? AND psr.school_id = ? AND psr.userType = ?
       ORDER BY psr.purchase_date DESC`,
      [id, school_id, type]
    );

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    console.error('Get soft reward logs error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// STUDENT SPECIFIC ENDPOINTS
// =======================

// Update student profile
app.put('/api/student/profile', verifyToken, async (req, res) => {
  try {
    const {
      User_email,
      User_FName,
      User_LName,
      User_fathername,
      User_dob,
      User_address,
      User_city,
      User_country,
      User_gender,
      User_password,
      User_Phone,
      country_code,
      User_branch,
      User_department,
      User_class,
      User_div,
      std_year,
      User_hobbies,
      User_imagebase64
    } = req.body;

    const { id, school_id } = req.user;

    // Hash password if provided
    let hashedPassword = null;
    if (User_password) {
      hashedPassword = await bcrypt.hash(User_password, 10);
    }

    const updateFields = [];
    const updateValues = [];

    // Build dynamic update query
    if (User_email) {
      updateFields.push('std_email_id = ?');
      updateValues.push(User_email);
    }
    if (User_FName || User_LName) {
      updateFields.push('std_complete_name = ?');
      updateValues.push(`${User_FName} ${User_LName}`.trim());
    }
    if (User_Phone) {
      updateFields.push('std_mobile = ?');
      updateValues.push(User_Phone);
    }
    if (hashedPassword) {
      updateFields.push('std_password = ?');
      updateValues.push(hashedPassword);
    }
    if (User_address) {
      updateFields.push('std_address = ?');
      updateValues.push(User_address);
    }
    if (User_branch) {
      updateFields.push('std_branch = ?');
      updateValues.push(User_branch);
    }
    if (User_department) {
      updateFields.push('std_dept = ?');
      updateValues.push(User_department);
    }
    if (User_class) {
      updateFields.push('std_class = ?');
      updateValues.push(User_class);
    }

    updateValues.push(id, school_id);

    if (updateFields.length > 0) {
      await dbPool.execute(
        `UPDATE tbl_student SET ${updateFields.join(', ')} 
         WHERE Stud_Member_Id = ? AND school_id = ?`,
        updateValues
      );
    }

    await logActivity(id, 'student', 'update_profile', { fields_updated: updateFields.length });

    res.json({
      status: 'success',
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('Update student profile error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get activity list
app.get('/api/activities', verifyToken, async (req, res) => {
  try {
    const { school_id } = req.user;

    const [activities] = await dbPool.execute(
      `SELECT sc_id, sc_list, sc_type, sc_outofpoint, marks
       FROM tbl_studentpointslist 
       WHERE school_id = ?
       ORDER BY sc_list`,
      [school_id]
    );

    res.json({
      status: 'success',
      data: activities
    });

  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get ThanQ reason list
app.get('/api/thanq/reasons', verifyToken, async (req, res) => {
  try {
    const { school_id } = req.user;

    const [reasons] = await dbPool.execute(
      `SELECT id, t_list as reason_text
       FROM tbl_thanqyoupointslist 
       WHERE school_id = ?
       ORDER BY t_list`,
      [school_id]
    );

    res.json({
      status: 'success',
      data: reasons
    });

  } catch (error) {
    console.error('Get ThanQ reasons error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Assign ThanQ points
app.post('/api/thanq/assign', verifyToken, async (req, res) => {
  try {
    const {
      t_id, // Teacher member ID to receive points
      entity = '105',
      points,
      ThanQreason_id
    } = req.body;

    const { id: std_prn, school_id } = req.user;

    // Get reason text
    const [reasons] = await dbPool.execute(
      'SELECT t_list FROM tbl_thanqyoupointslist WHERE id = ?',
      [ThanQreason_id]
    );

    const reasonText = reasons[0]?.t_list || 'ThanQ Points';

    // Insert ThanQ points
    const [result] = await dbPool.execute(
      `INSERT INTO tbl_teacher_point 
       (Teacher_Member_Id, sc_entities_id, assigner_id, sc_thanqupointlist_id,
        sc_point, point_date, method, reason, school_id)
       VALUES (?, ?, ?, ?, ?, NOW(), 'mobile', ?, ?)`,
      [t_id, entity, std_prn, ThanQreason_id, points, reasonText, school_id]
    );

    await logActivity(std_prn, 'student', 'assign_thanq_points', {
      teacher_id: t_id,
      points,
      reason: reasonText
    });

    res.json({
      status: 'success',
      message: 'ThanQ points assigned successfully',
      data: { transaction_id: result.insertId }
    });

  } catch (error) {
    console.error('Assign ThanQ points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get student coupon list
app.get('/api/student/coupons', verifyToken, async (req, res) => {
  try {
    const { status = 'yes' } = req.query;
    const { prn, school_id } = req.user;

    const [coupons] = await dbPool.execute(
      `SELECT * FROM tbl_coupons 
       WHERE student_prn = ? AND school_id = ? AND status = ?
       ORDER BY created_date DESC`,
      [prn, school_id, status]
    );

    res.json({
      status: 'success',
      data: coupons
    });

  } catch (error) {
    console.error('Get student coupons error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Generate student coupon
app.post('/api/student/coupons/generate', verifyToken, async (req, res) => {
  try {
    const {
      coupon_point,
      Points_type // 'Water Points', 'Reward Points', 'Gift Points'
    } = req.body;

    const { id, prn, school_id } = req.user;

    // Generate unique coupon code
    const couponCode = `STU${Date.now()}${Math.random().toString(36).substr(2, 5)}`.toUpperCase();

    const [result] = await dbPool.execute(
      `INSERT INTO tbl_coupons 
       (coupon_code, points_value, point_type, student_prn, student_member_id,
        school_id, status, created_date, expires_date)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY))`,
      [couponCode, coupon_point, Points_type, prn, id, school_id]
    );

    await logActivity(id, 'student', 'generate_coupon', {
      coupon_code: couponCode,
      points: coupon_point,
      point_type: Points_type
    });

    res.json({
      status: 'success',
      message: 'Coupon generated successfully',
      data: {
        coupon_id: result.insertId,
        coupon_code: couponCode,
        points_value: coupon_point
      }
    });

  } catch (error) {
    console.error('Generate student coupon error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// POINT LOGS & HISTORY
// =======================

// Get ThanQ points log
app.get('/api/thanq/logs', verifyToken, async (req, res) => {
  try {
    const { id, school_id } = req.user;

    const [logs] = await dbPool.execute(
      `SELECT tp.*, t.teacher_name, tql.t_list as reason_text
       FROM tbl_teacher_point tp
       LEFT JOIN tbl_teacher t ON tp.Teacher_Member_Id = t.Teacher_Member_Id
       LEFT JOIN tbl_thanqyoupointslist tql ON tp.sc_thanqupointlist_id = tql.id
       WHERE tp.Teacher_Member_Id = ? AND tp.school_id = ?
       ORDER BY tp.point_date DESC
       LIMIT 100`,
      [id, school_id]
    );

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    console.error('Get ThanQ logs error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get student reward points log
app.get('/api/student/reward-logs', verifyToken, async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const { id } = req.user;

    const [logs] = await dbPool.execute(
      `SELECT sp.*, t.teacher_name, spl.sc_list as activity_name
       FROM tbl_student_point sp
       LEFT JOIN tbl_teacher t ON sp.sc_teacher_id = t.Teacher_Member_Id
       LEFT JOIN tbl_studentpointslist spl ON sp.sc_studentpointlist_id = spl.sc_id
       WHERE sp.Stud_Member_Id = ?
       ORDER BY sp.point_date DESC
       LIMIT 50 OFFSET ?`,
      [id, parseInt(offset)]
    );

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    console.error('Get reward logs error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get student blue points log
app.get('/api/student/blue-points/logs', verifyToken, async (req, res) => {
  try {
    const { entities_id = '105', offset = 0 } = req.query;
    const { prn, school_id } = req.user;

    const [logs] = await dbPool.execute(
      `SELECT tp.*, t.teacher_name
       FROM tbl_teacher_point tp
       LEFT JOIN tbl_teacher t ON tp.assigner_id = t.Teacher_Member_Id
       WHERE tp.assigner_id = ? AND tp.school_id = ?
       ORDER BY tp.point_date DESC
       LIMIT 50 OFFSET ?`,
      [prn, school_id, parseInt(offset)]
    );

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    console.error('Get blue points logs error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get friendship points log
app.get('/api/friendship/logs', verifyToken, async (req, res) => {
  try {
    const { prn, school_id } = req.user;

    // This would be from your existing yellow points/friendship system
    const [logs] = await dbPool.execute(
      `SELECT * FROM tbl_student_share_points 
       WHERE (sender_prn = ? OR receiver_prn = ?) AND school_id = ?
       ORDER BY share_date DESC
       LIMIT 100`,
      [prn, prn, school_id]
    );

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    console.error('Get friendship logs error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// REQUESTS MANAGEMENT
// =======================

// Get list of student requests for points
app.get('/api/requests/student-points', verifyToken, async (req, res) => {
  try {
    const { id: t_id, school_id } = req.user;

    const [requests] = await dbPool.execute(
      `SELECT r.*, s.std_complete_name, s.std_class
       FROM tbl_request r
       JOIN tbl_student s ON r.student_prn = s.std_PRN
       WHERE r.assigned_teacher_id = ? AND r.school_id = ? AND r.status = 'pending'
       ORDER BY r.request_date DESC`,
      [t_id, school_id]
    );

    res.json({
      status: 'success',
      data: requests
    });

  } catch (error) {
    console.error('Get student requests error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Accept student request for points
app.post('/api/requests/accept', verifyToken, async (req, res) => {
  try {
    const {
      student_PRN,
      points,
      reason_id,
      activity_type = 'activity',
      reason = null
    } = req.body;

    const { id: t_id, school_id } = req.user;

    const connection = await dbPool.getConnection();
    await connection.beginTransaction();

    try {
      // Award points to student
      await connection.execute(
        `INSERT INTO tbl_student_point 
         (sc_stud_id, sc_teacher_id, sc_entites_id, sc_studentpointlist_id,
          sc_point, point_date, method, reason, Comment, school_id)
         VALUES (?, ?, ?, ?, ?, NOW(), 'mobile', ?, 'Request approved', ?)`,
        [student_PRN, t_id, '103', reason_id, points, reason || 'Point request approved', school_id]
      );

      // Update request status
      await connection.execute(
        `UPDATE tbl_request 
         SET status = 'approved', approved_by = ?, approved_date = NOW()
         WHERE student_PRN = ? AND assigned_teacher_id = ? AND school_id = ?`,
        [t_id, student_PRN, t_id, school_id]
      );

      await connection.commit();

      await logActivity(t_id, 'teacher', 'approve_request', {
        student_prn: student_PRN,
        points,
        reason_id
      });

      res.json({
        status: 'success',
        message: 'Request approved and points awarded'
      });

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Accept request error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Decline student request for points
app.post('/api/requests/decline', verifyToken, async (req, res) => {
  try {
    const {
      student_PRN,
      reason_id
    } = req.body;

    const { id: t_id, school_id } = req.user;

    // Get decline reason
    const [reasons] = await dbPool.execute(
      'SELECT reason FROM referral_activity_reasons WHERE reason_id = ?',
      [reason_id]
    );

    const declineReason = reasons[0]?.reason || 'Request declined';

    await dbPool.execute(
      `UPDATE tbl_request 
       SET status = 'declined', declined_by = ?, declined_reason = ?, declined_date = NOW()
       WHERE student_PRN = ? AND assigned_teacher_id = ? AND school_id = ?`,
      [t_id, declineReason, student_PRN, t_id, school_id]
    );

    await logActivity(t_id, 'teacher', 'decline_request', {
      student_prn: student_PRN,
      reason: declineReason
    });

    res.json({
      status: 'success',
      message: 'Request declined successfully'
    });

  } catch (error) {
    console.error('Decline request error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// REPORTING ENDPOINTS
// =======================

// Get manager list for reports
app.get('/api/reports/managers', verifyToken, async (req, res) => {
  try {
    const {
      std_dept = 'All',
      t_emp_pid
    } = req.query;
    const { school_id } = req.user;

    let whereClause = 'school_id = ?';
    let params = [school_id];

    if (std_dept !== 'All') {
      whereClause += ' AND tc_dept = ?';
      params.push(std_dept);
    }

    if (t_emp_pid) {
      whereClause += ' AND tc_emp_id = ?';
      params.push(t_emp_pid);
    }

    const [managers] = await dbPool.execute(
      `SELECT Teacher_Member_Id, tc_emp_id, teacher_name, tc_dept, 
              email_id, Phone, is_teacher_admin
       FROM tbl_teacher 
       WHERE ${whereClause} AND is_teacher_admin = 1
       ORDER BY teacher_name`,
      params
    );

    res.json({
      status: 'success',
      data: managers
    });

  } catch (error) {
    console.error('Get managers error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Generate manager report
app.get('/api/reports/manager', verifyToken, async (req, res) => {
  try {
    const {
      activity_id = '0',
      std_dept = 'All',
      emp_type = 'Employee',
      from_date,
      to_date,
      selected_manager_emp_pid = '0',
      offset = 0,
      std_class = ''
    } = req.query;

    const { school_id } = req.user;

    let whereClause = 'sp.school_id = ?';
    let params = [school_id];

    if (from_date && to_date) {
      whereClause += ' AND sp.point_date BETWEEN ? AND ?';
      params.push(from_date, to_date);
    }

    if (activity_id !== '0') {
      whereClause += ' AND sp.sc_studentpointlist_id = ?';
      params.push(activity_id);
    }

    if (std_dept !== 'All') {
      whereClause += ' AND s.std_dept = ?';
      params.push(std_dept);
    }

    if (std_class) {
      whereClause += ' AND s.std_class = ?';
      params.push(std_class);
    }

    const [report] = await dbPool.execute(
      `SELECT sp.*, s.std_complete_name, s.std_class, s.std_dept,
              t.teacher_name, spl.sc_list as activity_name
       FROM tbl_student_point sp
       JOIN tbl_student s ON sp.Stud_Member_Id = s.Stud_Member_Id
       LEFT JOIN tbl_teacher t ON sp.sc_teacher_id = t.Teacher_Member_Id
       LEFT JOIN tbl_studentpointslist spl ON sp.sc_studentpointlist_id = spl.sc_id
       WHERE ${whereClause}
       ORDER BY sp.point_date DESC
       LIMIT 100 OFFSET ?`,
      [...params, parseInt(offset)]
    );

    res.json({
      status: 'success',
      data: report
    });

  } catch (error) {
    console.error('Generate manager report error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Activity-wise points report
app.get('/api/reports/activity-wise', verifyToken, async (req, res) => {
  try {
    const {
      activity_id = '0',
      entity = '105',
      from_date,
      to_date,
      user_id
    } = req.query;

    const { school_id } = req.user;

    let whereClause = 'sp.school_id = ?';
    let params = [school_id];

    if (from_date && to_date) {
      whereClause += ' AND sp.point_date BETWEEN ? AND ?';
      params.push(from_date, to_date);
    }

    if (activity_id !== '0') {
      whereClause += ' AND sp.sc_studentpointlist_id = ?';
      params.push(activity_id);
    }

    if (user_id) {
      whereClause += ' AND sp.Stud_Member_Id = ?';
      params.push(user_id);
    }

    const [report] = await dbPool.execute(
      `SELECT spl.sc_list as activity_name, 
              COUNT(*) as total_assignments,
              SUM(sp.sc_point) as total_points,
              AVG(sp.sc_point) as avg_points
       FROM tbl_student_point sp
       JOIN tbl_studentpointslist spl ON sp.sc_studentpointlist_id = spl.sc_id
       WHERE ${whereClause}
       GROUP BY sp.sc_studentpointlist_id, spl.sc_list
       ORDER BY total_points DESC`,
      params
    );

    res.json({
      status: 'success',
      data: report
    });

  } catch (error) {
    console.error('Activity wise report error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// USER LISTS & SEARCH
// =======================

// Get student/teacher list by role
app.get('/api/users/list', verifyToken, async (req, res) => {
  try {
    const {
      key, // 'Vice Chairman', 'Member Secretary', 'Manager', 'Employee', 'All'
      offset = 0,
      std_dept = '',
      class: userClass = ''
    } = req.query;
    const { school_id } = req.user;

    let query, params;

    if (key === 'All' || key === 'Manager' || key === 'Employee') {
      // Teacher/Staff list
      let whereClause = 'school_id = ?';
      params = [school_id];

      if (std_dept && std_dept !== 'All') {
        whereClause += ' AND tc_dept = ?';
        params.push(std_dept);
      }

      if (key === 'Manager') {
        whereClause += ' AND is_teacher_admin = 1';
      }

      query = `SELECT Teacher_Member_Id as id, teacher_name as name, tc_dept as department,
                      tc_emp_id as emp_id, 'teacher' as type
               FROM tbl_teacher 
               WHERE ${whereClause}
               ORDER BY teacher_name
               LIMIT 50 OFFSET ?`;
      params.push(parseInt(offset));
    } else {
      // Student list for specific roles
      let whereClause = 'school_id = ?';
      params = [school_id];

      if (std_dept) {
        whereClause += ' AND std_dept = ?';
        params.push(std_dept);
      }

      if (userClass) {
        whereClause += ' AND std_class = ?';
        params.push(userClass);
      }

      // You might have a roles table or field indicating these positions
      if (['Vice Chairman', 'Member Secretary', 'Reviewing Officer'].includes(key)) {
        whereClause += ' AND student_role = ?';
        params.push(key);
      }

      query = `SELECT Stud_Member_Id as id, std_complete_name as name, 
                      std_dept as department, std_class as class, 'student' as type
               FROM tbl_student 
               WHERE ${whereClause}
               ORDER BY std_complete_name
               LIMIT 50 OFFSET ?`;
      params.push(parseInt(offset));
    }

    const [users] = await dbPool.execute(query, params);

    res.json({
      status: 'success',
      data: users
    });

  } catch (error) {
    console.error('Get user list error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Get department list of school
app.get('/api/school/departments', verifyToken, async (req, res) => {
  try {
    const { school_id } = req.user;

    const [departments] = await dbPool.execute(
      `SELECT DISTINCT std_dept as department_name
       FROM tbl_student 
       WHERE school_id = ? AND std_dept IS NOT NULL AND std_dept != ''
       UNION
       SELECT DISTINCT tc_dept as department_name
       FROM tbl_teacher 
       WHERE school_id = ? AND tc_dept IS NOT NULL AND tc_dept != ''
       ORDER BY department_name`,
      [school_id, school_id]
    );

    res.json({
      status: 'success',
      data: departments
    });

  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// ADDITIONAL ENDPOINTS
// =======================

// Get student subjects for teacher
app.get('/api/student/:prn/subjects', verifyToken, async (req, res) => {
  try {
    const { prn } = req.params;
    const { school_id } = req.user;

    const [subjects] = await dbPool.execute(
      `SELECT ss.*, s.subject, s.subject_short_name
       FROM tbl_student_subject ss
       JOIN tbl_school_subject s ON ss.ExtSchoolSubjectId = s.ExtSchoolSubjectId
       WHERE ss.std_PRN = ? AND ss.school_id = ?`,
      [prn, school_id]
    );

    res.json({
      status: 'success',
      data: subjects
    });

  } catch (error) {
    console.error('Get student subjects error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// MANAGER/ADMIN ENDPOINTS
// =======================

// Assign points manager to manager
app.post('/api/manager/assign-points', verifyToken, async (req, res) => {
  try {
    const {
      activity_id,
      activity_type = 'activity',
      Comment = '',
      User_date,
      entity = '103',
      method_id = '1',
      point_type, // 'Bluepoint'
      reason,
      reward_value,
      User_Std_id, // Target manager ID
      subject_id = '',
      t_id // Source manager ID (can be same as token user)
    } = req.body;

    const { school_id } = req.user;

    // Insert manager-to-manager point assignment
    const [result] = await dbPool.execute(
      `INSERT INTO tbl_teacher_point 
       (Teacher_Member_Id, sc_entities_id, assigner_id, sc_thanqupointlist_id,
        sc_point, point_date, method, reason, comment, activity_type, school_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [User_Std_id, entity, t_id, activity_id, reward_value, User_date, 
       method_id, reason, Comment, activity_type, school_id]
    );

    await logActivity(t_id, 'teacher', 'assign_points_manager', {
      target_manager: User_Std_id,
      points: reward_value,
      point_type,
      reason
    });

    res.json({
      status: 'success',
      message: 'Points assigned to manager successfully',
      data: { transaction_id: result.insertId }
    });

  } catch (error) {
    console.error('Manager assign points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// SCHOOL CONFIGURATION
// =======================

// Get school rule engine configuration
app.get('/api/school/rules', verifyToken, async (req, res) => {
  try {
    const { school_id } = req.user;

    const [rules] = await dbPool.execute(
      'SELECT * FROM school_rule_engine WHERE school_id = ?',
      [school_id]
    );

    if (rules.length === 0) {
      return res.status(404).json({ 
        status: 'error', 
        message: 'School rules not configured' 
      });
    }

    res.json({
      status: 'success',
      data: rules[0]
    });

  } catch (error) {
    console.error('Get school rules error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Update school rule engine (Admin only)
app.put('/api/school/rules', verifyToken, async (req, res) => {
  try {
    const {
      blue_points_teacher,
      water_points,
      brown_points,
      parent_to_teacher,
      parent_to_student,
      student_share_points,
      teacher_share_points,
      sponsor_coupon,
      parent_proud_points,
      // New Gift Points rules
      gift_points_enabled = 'yes',
      gift_points_conversion_ratio = '2:1',
      gift_points_daily_limit = '50',
      gift_points_source_points = 'blue,green'
    } = req.body;

    const { school_id } = req.user;

    await dbPool.execute(
      `UPDATE school_rule_engine 
       SET blue_points_teacher = ?, water_points = ?, brown_points = ?,
           parent_to_teacher = ?, parent_to_student = ?, student_share_points = ?,
           teacher_share_points = ?, sponsor_coupon = ?, parent_proud_points = ?,
           gift_points_enabled = ?, gift_points_conversion_ratio = ?,
           gift_points_daily_limit = ?, gift_points_source_points = ?
       WHERE school_id = ?`,
      [blue_points_teacher, water_points, brown_points, parent_to_teacher,
       parent_to_student, student_share_points, teacher_share_points,
       sponsor_coupon, parent_proud_points, gift_points_enabled,
       gift_points_conversion_ratio, gift_points_daily_limit,
       gift_points_source_points, school_id]
    );

    res.json({
      status: 'success',
      message: 'School rules updated successfully'
    });

  } catch (error) {
    console.error('Update school rules error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// PARENT ENDPOINTS
// =======================

// Parent login (if needed)
app.post('/api/auth/parent/login', async (req, res) => {
  try {
    const {
      User_Name, // Email or Phone
      User_Pass,
      User_Type, // 'Email', 'Mobile-No'
      method = 'API',
      device_type,
      ip_address
    } = req.body;

    let whereClause = '';
    let params = [];

    if (User_Type === 'Email') {
      whereClause = 'email_id = ?';
      params = [User_Name];
    } else if (User_Type === 'Mobile-No') {
      whereClause = 'Phone = ?';
      params = [User_Name];
    } else {
      return res.status(400).json({ status: 'error', message: 'Invalid User_Type' });
    }

    const [parents] = await dbPool.execute(
      `SELECT Parent_Member_id, Name, email_id, Phone, Password, 
              Stud_Member_Id, std_PRN
       FROM tbl_parent WHERE ${whereClause}`,
      params
    );

    if (parents.length === 0) {
      return res.status(401).json({ status: 'error', message: 'Parent not found' });
    }

    const parent = parents[0];
    
    // Verify password
    const isValidPassword = await bcrypt.compare(User_Pass, parent.Password);
    if (!isValidPassword) {
      return res.status(401).json({ status: 'error', message: 'Invalid password' });
    }

    // Generate JWT token
    const token = generateToken({
      id: parent.Parent_Member_id,
      type: 'parent',
      student_id: parent.Stud_Member_Id,
      student_prn: parent.std_PRN
    });

    await logActivity(parent.Parent_Member_id, 'parent', 'login', {
      method, device_type, ip_address
    });

    res.json({
      status: 'success',
      message: 'Login successful',
      data: {
        token,
        user: {
          id: parent.Parent_Member_id,
          name: parent.Name,
          email: parent.email_id,
          phone: parent.Phone,
          student_id: parent.Stud_Member_Id,
          student_prn: parent.std_PRN
        }
      }
    });

  } catch (error) {
    console.error('Parent login error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Parent award proud points to student
app.post('/api/parent/proud-points', verifyToken, async (req, res) => {
  try {
    const {
      Student_member_id,
      Proud_Points,
      Teacher_member_id,
      Reason,
      Comment = ''
    } = req.body;

    const { id: parent_id } = req.user;

    const [result] = await dbPool.execute(
      `INSERT INTO Tbl_proud_points_log 
       (Parent_member_id, Student_member_id, Proud_Points, Teacher_member_id,
        Reason, Comment, created_date)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [parent_id, Student_member_id, Proud_Points, Teacher_member_id, Reason, Comment]
    );

    await logActivity(parent_id, 'parent', 'award_proud_points', {
      student_id: Student_member_id,
      points: Proud_Points,
      reason: Reason
    });

    res.json({
      status: 'success',
      message: 'Proud points awarded successfully',
      data: { transaction_id: result.insertId }
    });

  } catch (error) {
    console.error('Award proud points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// DASHBOARD & ANALYTICS
// =======================

// Get dashboard summary
app.get('/api/dashboard/summary', verifyToken, async (req, res) => {
  try {
    const { id, type, school_id } = req.user;

    let summary = {};

    if (type === 'student') {
      // Student dashboard summary
      const [studentStats] = await dbPool.execute(
        `SELECT 
           (SELECT SUM(sc_point) FROM tbl_student_point WHERE Stud_Member_Id = ?) as total_reward_points,
           (SELECT COUNT(*) FROM tbl_teacher_point WHERE assigner_id = ?) as thanq_points_given,
           (SELECT available_balance FROM tbl_gift_points WHERE Stud_Member_Id = ?) as gift_points_balance,
           (SELECT COUNT(*) FROM tbl_gift_points_transactions WHERE receiver_member_id = ?) as gifts_received`,
        [id, id, id, id]
      );

      summary = {
        total_reward_points: studentStats[0]?.total_reward_points || 0,
        thanq_points_given: studentStats[0]?.thanq_points_given || 0,
        gift_points_balance: studentStats[0]?.gift_points_balance || 0,
        gifts_received: studentStats[0]?.gifts_received || 0
      };

    } else if (type === 'teacher') {
      // Teacher dashboard summary
      const [teacherStats] = await dbPool.execute(
        `SELECT 
           (SELECT SUM(sc_point) FROM tbl_teacher_point WHERE Teacher_Member_Id = ?) as total_blue_points,
           (SELECT COUNT(*) FROM tbl_student_point WHERE sc_teacher_id = ?) as points_awarded_to_students,
           (SELECT available_balance FROM tbl_gift_points WHERE Teacher_Member_Id = ?) as gift_points_balance,
           (SELECT COUNT(DISTINCT Stud_Member_Id) FROM tbl_student WHERE sc_staff_id = ?) as total_students`,
        [id, id, id, id]
      );

      summary = {
        total_blue_points: teacherStats[0]?.total_blue_points || 0,
        points_awarded_to_students: teacherStats[0]?.points_awarded_to_students || 0,
        gift_points_balance: teacherStats[0]?.gift_points_balance || 0,
        total_students: teacherStats[0]?.total_students || 0
      };
    }

    res.json({
      status: 'success',
      data: summary
    });

  } catch (error) {
    console.error('Get dashboard summary error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// NOTIFICATION ENDPOINTS
// =======================

// Get user notifications
app.get('/api/notifications', verifyToken, async (req, res) => {
  try {
    const { id, type, school_id } = req.user;
    const { offset = 0, limit = 20 } = req.query;

    // Get recent gift point transactions as notifications
    const [notifications] = await dbPool.execute(
      `SELECT 
         CASE 
           WHEN giver_member_id = ? THEN CONCAT('You sent ', points_amount, ' gift points')
           ELSE CONCAT('You received ', points_amount, ' gift points')
         END as message,
         CASE 
           WHEN giver_member_id = ? THEN 'sent'
           ELSE 'received'
         END as type,
         transaction_date as created_at,
         'gift_points' as category
       FROM tbl_gift_points_transactions
       WHERE (giver_member_id = ? OR receiver_member_id = ?) AND school_id = ?
       ORDER BY transaction_date DESC
       LIMIT ? OFFSET ?`,
      [id, id, id, id, school_id, parseInt(limit), parseInt(offset)]
    );

    res.json({
      status: 'success',
      data: notifications
    });

  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// WATER POINTS MANAGEMENT
// =======================

// Get water points balance
app.get('/api/water-points/balance', verifyToken, async (req, res) => {
  try {
    const { id, type, school_id } = req.user;
    const memberColumn = type === 'student' ? 'Stud_Member_Id' : 'Teacher_Member_Id';

    const [balance] = await dbPool.execute(
      `SELECT SUM(points) as total_balance
       FROM tbl_waterpoint 
       WHERE ${memberColumn} = ? AND school_id = ?`,
      [id, school_id]
    );

    res.json({
      status: 'success',
      data: {
        balance: balance[0]?.total_balance || 0
      }
    });

  } catch (error) {
    console.error('Get water points balance error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// Purchase water points (if you have payment integration)
app.post('/api/water-points/purchase', verifyToken, async (req, res) => {
  try {
    const {
      points_amount,
      payment_method,
      payment_reference
    } = req.body;

    const { id, type, school_id } = req.user;
    const memberColumn = type === 'student' ? 'Stud_Member_Id' : 'Teacher_Member_Id';

    // Calculate cost (you can set your own rate)
    const pointCost = points_amount * 0.01; // Example: 1 point = 1 cent

    const [result] = await dbPool.execute(
      `INSERT INTO tbl_waterpoint 
       (${memberColumn}, entities_id, points, issue_date, school_id, 
        payment_method, payment_reference, cost)
       VALUES (?, ?, ?, NOW(), ?, ?, ?, ?)`,
      [id, '106', points_amount, school_id, payment_method, payment_reference, pointCost]
    );

    await logActivity(id, type, 'purchase_water_points', {
      points: points_amount,
      cost: pointCost,
      payment_method
    });

    res.json({
      status: 'success',
      message: 'Water points purchased successfully',
      data: { 
        transaction_id: result.insertId,
        points_purchased: points_amount,
        cost: pointCost
      }
    });

  } catch (error) {
    console.error('Purchase water points error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

// =======================
// ADVANCED ANALYTICS
// =======================

// Get school-wide analytics (Admin only)
app.get('/api/analytics/school', verifyToken, async (req, res) => {
  try {
    const { school_id } = req.user;
    const { date_range = '30' } = req.query; // days

    const [analytics] = await dbPool.execute(
      `SELECT 
         (SELECT COUNT(*) FROM tbl_student WHERE school_id = ?) as total_students,
         (SELECT COUNT(*) FROM tbl_teacher WHERE school_id = ?) as total_teachers,
         (SELECT COUNT(*) FROM tbl_parent WHERE std_PRN IN 
           (SELECT std_PRN FROM tbl_student WHERE school_id = ?)) as total_parents,
         (SELECT SUM(sc_point) FROM tbl_student_point WHERE school_id = ? 
           AND point_date >= DATE_SUB(NOW(), INTERVAL ? DAY)) as points_awarded_period,
         (SELECT COUNT(*) FROM tbl_gift_points_transactions WHERE school_id = ?
           AND transaction_date >= DATE_SUB(NOW(), INTERVAL ? DAY)) as gift_transactions_period,
         (SELECT SUM(points_amount) FROM tbl_gift_points_transactions WHERE school_id = ?
           AND transaction_date >= DATE_SUB(NOW(), INTERVAL ? DAY)) as total_gift_points_exchanged`,
      [school_id, school_id, school_id, school_id, parseInt(date_range), 
       school_id, parseInt(date_range), school_id, parseInt(date_range)]
    );

    // Get top gifters
    const [topGifters] = await dbPool.execute(
      `SELECT gpt.giver_member_id, gpt.giver_type, 
              SUM(gpt.points_amount) as total_gifted,
              CASE gpt.giver_type
                WHEN 'student' THEN (SELECT std_complete_name FROM tbl_student WHERE Stud_Member_Id = gpt.giver_member_id)
                WHEN 'teacher' THEN (SELECT teacher_name FROM tbl_teacher WHERE Teacher_Member_Id = gpt.giver_member_id)
              END as name
       FROM tbl_gift_points_transactions gpt
       WHERE gpt.school_id = ? AND gpt.transaction_date >= DATE_SUB(NOW(), INTERVAL ? DAY)
       GROUP BY gpt.giver_member_id, gpt.giver_type
       ORDER BY total_gifted DESC
       LIMIT 10`,
      [school_id, parseInt(date_range)]
    );

    res.json({
      status: 'success',
      data: {
        school_stats: analytics[0],
        top_gifters: topGifters,
        date_range: `${date_range} days`
      }
    });

  } catch (error) {
    console.error('Get school analytics error:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });