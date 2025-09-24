const db = require('../db/db');

// Get all School Admins
exports.getAllSchoolAdmins = async (req, res) => {
  try {

     const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    // Get total number of sponsors
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_school_admin');
    const totalSponsors = countResult[0].count;

    // Get paginated sponsors
    const [rows] = await db.query('SELECT * FROM tbl_school_admin LIMIT ? OFFSET ?', [limit, offset]);
    
    res.status(200).json({
      response_status: "200",
      response_message: "Fetched school admins successfully",
      details: `${rows.length} school admins fetched`,
      total: totalSponsors,
      page: page,
      totalPages: Math.ceil(totalSponsors / limit),
      count: rows.length,
      data: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ response_status: "500", response_message: "Failed to fetch school admins" });
  }
};

// Get one School Admin by ID
exports.getSchoolAdmin = async (req, res) => {
  const id = parseInt(req.params.id);
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Fetch the school admin
    const [rows] = await db.query('SELECT * FROM tbl_school_admin WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        response_status: "404",
        response_message: "School admin not found"
      });
    }

    // Find the position of the school admin (based on id ASC)
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_school_admin WHERE id <= ?',
      [id]
    );
    const position = positionResult[0].position;
    const page = Math.ceil(position / limit);

    // Get total number of admins
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_school_admin');
    const total = countResult[0].count;

    res.status(200).json({
      response_status: "200",
      response_message: "Fetched school admin",
      details: `School admin with ID ${id} fetched`,
      total: total,
      page: page,
      totalPages: Math.ceil(total / limit),
      data: rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Error fetching school admin"
    });
  }
};


// Add a School Admin
exports.addSchoolAdmin = async (req, res) => {
  const data = req.body;
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Insert new admin
    const [result] = await db.query('INSERT INTO tbl_school_admin SET ?', data);
    const insertedId = result.insertId;

    // Get position of the inserted record based on id ordering
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_school_admin WHERE id <= ?',
      [insertedId]
    );
    const position = positionResult[0].position;

    const page = Math.ceil(position / limit);

    // Get total number of records
    const [countResult] = await db.query('SELECT COUNT(*) AS total FROM tbl_school_admin');
    const total = countResult[0].total;

    
    const [adminRows] = await db.query('SELECT * FROM tbl_school_admin WHERE id = ?', [insertedId]);

    res.status(201).json({
      response_status: "201",
      response_message: "School admin added successfully",
      page: page,
      total: total,
      count: limit,
      totalPages: Math.ceil(total / limit),
      data: adminRows[0] // or: { id: insertedId, ...data }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Failed to add school admin"
    });
  }
};


// Update a School Admin
exports.updateSchoolAdmin = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Fetch original data
    const [originalRows] = await db.query('SELECT * FROM tbl_school_admin WHERE id = ?', [id]);

    if (originalRows.length === 0) {
      return res.status(404).json({
        response_status: "404",
        response_message: "School admin not found"
      });
    }

    const originalData = originalRows[0];

    // Perform update
    const [result] = await db.query('UPDATE tbl_school_admin SET ? WHERE id = ?', [data, id]);

    if (result.affectedRows === 0) {
      return res.status(400).json({
        response_status: "400",
        response_message: "No changes were made"
      });
    }

    // Get updated record
    const [updatedRows] = await db.query('SELECT * FROM tbl_school_admin WHERE id = ?', [id]);
    const updatedData = updatedRows[0];

    // Determine what fields changed
    const changedFields = [];
    for (const key in data) {
      if (data.hasOwnProperty(key) && data[key] !== originalData[key]) {
        changedFields.push(`${key}: "${originalData[key]}" → "${data[key]}"`);
      }
    }

    // Get the position of this record
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_school_admin WHERE id <= ?',
      [id]
    );
    const position = positionResult[0].position;
    const page = Math.ceil(position / limit);

    // Get total admins
    const [countResult] = await db.query('SELECT COUNT(*) AS total FROM tbl_school_admin');
    const total = countResult[0].total;

    res.status(200).json({
      response_status: "200",
      response_message: "School admin updated successfully",
      details: changedFields.length > 0
        ? `Updated fields: ${changedFields.join(', ')}`
        : "No actual changes in values.",
      page: page,
      total: total,
      totalPages: Math.ceil(total / limit),
      data: updatedData
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Failed to update school admin"
    });
  }
};


// Delete a School Admin
exports.deleteSchoolAdmin = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await db.query('DELETE FROM tbl_school_admin WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ response_status: "404", response_message: "School admin not found" });
    }
    res.status(200).json({ response_status: "200", response_message: "School admin deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ response_status: "500", response_message: "Failed to delete school admin" });
  }
};