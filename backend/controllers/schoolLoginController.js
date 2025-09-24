const pool = require('../db/db');

// important helpers
const isEmail = (s) => typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
const normalizeMobile = (s) => {
  if (!s || typeof s !== 'string') return '';
  return s.replace(/\D/g, '').slice(-10); // keep last 10 digits
};

exports.login = async (req, res) => {
  try {
    const {
      admin_email = '',
      admin_password = '',
      school_id = '',
      user_type = ''
    } = req.body;

    const URLNAME = process.env.URLNAME || '';

    // required fields
    if (!admin_email || !admin_password || !school_id || !user_type) {
      return res.status(400).json({ responseStatus: 207, responseMessage: "Wrong Credentials", posts: "" });
    }

    // determine column/value based on user_type (strict)
    const type = user_type.toString().trim().toLowerCase();
    let column, value;

    if (type === 'email') {
      if (!isEmail(admin_email)) {
        return res.status(400).json({ responseStatus: 206, responseMessage: "Email Id Not match" });
      }
      column = 'email';
      value = admin_email.trim();
    } else if (type === 'mobile') {
      const normalized = normalizeMobile(admin_email);
      if (!/^\d{10}$/.test(normalized)) {
        return res.status(400).json({ responseStatus: 206, responseMessage: "Mobile No. Not match" });
      }
      column = 'mobile';
      value = normalized;
    } else {
      return res.status(400).json({ responseStatus: 209, responseMessage: "Wrong User Type" });
    }

    // try exact match
    const [rows] = await pool.query(
      `SELECT * FROM tbl_school_admin WHERE ${column} = ? AND school_id = ? AND password = ? LIMIT 1`,
      [value, school_id, admin_password]
    );

    if (rows.length) {
      const posts = rows.map(row => {
        const { password, ...safe } = row;
        return { ...safe, tnc_link: `${URLNAME}/core/tnc.php` };
      });
      const message = column === 'email' ? 'OK' : 'OK1';
      return res.json({ responseStatus: 200, responseMessage: message, posts });
    }

    // school exists?
    const [schoolCheck] = await pool.query(`SELECT 1 FROM tbl_school_admin WHERE school_id = ? LIMIT 1`, [school_id]);
    if (!schoolCheck.length) {
      return res.status(400).json({ responseStatus: 204, responseMessage: "School Id Not match" });
    }

    // identifier exists for school?
    if (column === 'email') {
      const [c] = await pool.query(`SELECT 1 FROM tbl_school_admin WHERE email = ? AND school_id = ? LIMIT 1`, [value, school_id]);
      if (!c.length) return res.status(400).json({ responseStatus: 206, responseMessage: "Email Id Not match" });
    } else {
      const [c] = await pool.query(`SELECT 1 FROM tbl_school_admin WHERE mobile = ? AND school_id = ? LIMIT 1`, [value, school_id]);
      if (!c.length) return res.status(400).json({ responseStatus: 206, responseMessage: "Mobile No. Not match" });
    }

    // password exists anywhere?
    const [pwCheck] = await pool.query(`SELECT 1 FROM tbl_school_admin WHERE password = ? LIMIT 1`, [admin_password]);
    if (!pwCheck.length) {
      return res.status(400).json({ responseStatus: 208, responseMessage: "Password Not match" });
    }

    // fallback
    return res.status(400).json({ responseStatus: 207, responseMessage: "Wrong Credentials", posts: "" });

  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ responseStatus: 500, responseMessage: "Internal Server Error" });
  }
};
