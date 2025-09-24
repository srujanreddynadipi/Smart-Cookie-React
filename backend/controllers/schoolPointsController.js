const db = require('../db/db');

// Get School Points History (now using tbl_school_admin)
const getSchoolPointsHistory = async (req, res) => {
  let { id } = req.params;
  if (!id) {
    return res.status(400).json({ success: false, message: "School ID required" });
  }

  // normalize: trim whitespace and remove surrounding quotes if any
  id = String(id).trim().replace(/^"+|"+$/g, '').replace(/^'+|'+$/g, '');

  try {
    let school;

    // 1) numeric -> treat as tbl_school.id
    if (/^\d+$/.test(id)) {
      const [rows] = await db.query(
        `SELECT id, school_name FROM tbl_school WHERE id = ? LIMIT 1`,
        [id]
      );
      if (rows.length === 0) {
        return res.status(404).json({ success: false, message: "School not found (by numeric id)" });
      }
      school = rows[0];
    } else {
      // 2) non-numeric -> try to resolve using tbl_school_admin (multiple useful columns),
      //    then fallback to tbl_school.school_name partial match.
      //
      // Columns used (from your DESCRIBE):
      //  - a.school_id (varchar(30))        - likely stores values like "1-476065432"
      //  - a.school_name (varchar(255))     - admin's copy of school name
      //  - a.DTECode (varchar(50))          - some code values
      //  - a.group_name (varchar(50))       - group name codes
      //  - a.university_code (varchar(50))  - other code
      //
      // Adjust/add columns here if you have other identifier columns to check.

      const [rows] = await db.query(
        `SELECT s.id, s.school_name
         FROM tbl_school_admin a
         JOIN tbl_school s ON a.school_id = s.id
         WHERE
           a.school_id = ?
           OR a.school_name = ?
           OR a.DTECode = ?
           OR a.group_name = ?
           OR a.university_code = ?
           OR s.school_name = ?
         LIMIT 1`,
        [id, id, id, id, id, id]
      );

      if (rows.length > 0) {
        school = rows[0];
      } else {
        // fallback: try partial match on tbl_school.school_name (case-insensitive)
        const [rows2] = await db.query(
          `SELECT id, school_name FROM tbl_school WHERE school_name LIKE ? LIMIT 1`,
          [`%${id}%`]
        );
        if (rows2.length > 0) {
          school = rows2[0];
        } else {
          return res.status(404).json({ success: false, message: "School not found (by admin codes or name)" });
        }
      }
    }

    // Now we have resolved school.id -> fetch all entries from tbl_school_admin for that school
    const [admins] = await db.query(
      `SELECT a.*, s.school_name
       FROM tbl_school_admin a
       JOIN tbl_school s ON a.school_id = s.id
       WHERE s.id = ?
       ORDER BY a.id DESC`,
      [school.id]
    );

    return res.json({
      success: true,
      message: admins.length
        ? `Found ${admins.length} admin entries for school_id ${school.id}`
        : "No admin entries found for this school",
      data: admins
    });
  } catch (err) {
    console.error("getSchoolPointsHistory error:", err);
    return res.status(500).json({ success: false, message: "Database error", error: err.message || err });
  }
};



// Get School Total Points
const getSchoolTotalPoints = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ success: false, message: "School ID required" });
  }

  try {
    const [rows] = await db.query(
      `SELECT id, school_name, 
              school_assigned_point, 
              school_balance_point 
       FROM tbl_school 
       WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "School not found" });
    }

    res.json({
      success: true,
      message: `Total points for school_id ${id}`,
      data: rows[0]
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Database error", error: err.message });
  }
};


// Add Points to School
const addSchoolPoints = async (req, res) => {
  let { points, point_color, credited_by, credited_by_id } = req.body;
  const { id } = req.params; // can be numeric OR like "1-34333"

  if (!id || !points || !point_color || !credited_by) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const role = credited_by.toLowerCase();

  if (!["cookie_admin", "group_admin"].includes(role)) {
    return res.status(403).json({
      success: false,
      message: "Only Cookie Admin or Group Admin can credit points to schools"
    });
  }

  try {
    await db.query("START TRANSACTION");

    let resolvedSchoolId = null;

    // Numeric ID (check if school exists)
    if (/^\d+$/.test(id)) {
      const [rows] = await db.query(`SELECT id FROM tbl_school WHERE id = ?`, [id]);
      if (rows.length === 0) {
        await db.query("ROLLBACK");
        return res.status(404).json({ success: false, message: "School not found" });
      }
      resolvedSchoolId = rows[0].id;
    }
    // ID like "1-34333" (resolve via school_admin)
    else {
      const [rows] = await db.query(
        `SELECT s.id FROM tbl_school s
         JOIN tbl_school_admin a ON a.school_id = s.id
         WHERE a.school_id = ? LIMIT 1`,
        [id]
      );
      if (rows.length === 0) {
        await db.query("ROLLBACK");
        return res.status(404).json({ success: false, message: "School not found" });
      }
      resolvedSchoolId = rows[0].id;
    }

    // Step 1: Update school totals
    const [updateResult] = await db.query(
      `UPDATE tbl_school 
       SET school_assigned_point = IFNULL(school_assigned_point,0) + ?, 
           school_balance_point = IFNULL(school_balance_point,0) + ? 
       WHERE id = ?`,
      [points, points, resolvedSchoolId]
    );

    // Just in case school vanished mid-transaction
    if (updateResult.affectedRows === 0) {
      await db.query("ROLLBACK");
      return res.status(404).json({ success: false, message: "School not found" });
    }

    // Step 2: Insert into correct log table
    if (role === "cookie_admin") {
      await db.query(
        `INSERT INTO tbl_distribute_points_by_cookieadmin 
         (assigned_by, points, point_color, entity_name, entity_id, date, time) 
         SELECT ?, ?, ?, s.school_name, s.id, CURDATE(), CURTIME()
         FROM tbl_school s WHERE s.id = ?`,
        [credited_by, points, point_color, resolvedSchoolId]
      );
    }

    if (role === "group_admin") {
      await db.query(
        `INSERT INTO tbl_distribute_points_by_groupadmin 
         (assigned_by, points, point_color, entity_name, entity_id, date, time) 
         SELECT ?, ?, ?, s.school_name, s.id, CURDATE(), CURTIME()
         FROM tbl_school s WHERE s.id = ?`,
        [credited_by, points, point_color, resolvedSchoolId]
      );
    }

    await db.query("COMMIT");

    res.json({
      success: true,
      message: `Points credited successfully by ${role}`,
      school_id: resolvedSchoolId,
      created_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    });
  } catch (err) {
    await db.query("ROLLBACK");
    res.status(500).json({ success: false, error: err.message });
  }
};


const getAllSchoolsPoints = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id AS school_id,
        school_name,
        school_assigned_point,
        school_balance_point,
        (school_assigned_point + school_balance_point) AS total_points
      FROM tbl_school
      ORDER BY total_points DESC
    `);

    res.json({
      success: true,
      message: rows.length 
        ? `Found ${rows.length} schools with total points` 
        : "No schools found",
      data: rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Database error",
      error: err.message
    });
  }
};


module.exports = {
  addSchoolPoints,
  getSchoolPointsHistory,
  getSchoolTotalPoints,
  getAllSchoolsPoints
};
