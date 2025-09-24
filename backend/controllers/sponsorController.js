const db = require('../db/db');

// Get all Sponsors
exports.getAllSponsors = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    // Get total number of sponsors
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_sponsorer');
    const totalSponsors = countResult[0].count;

    // Get paginated sponsors
    const [rows] = await db.query('SELECT * FROM tbl_sponsorer LIMIT ? OFFSET ?', [limit, offset]);

    res.status(200).json({
      response_status: "200",
      response_message: "Fetched sponsors successfully",
      details: `${rows.length} sponsors fetched`,
      total: totalSponsors,
      page: page,
      totalPages: Math.ceil(totalSponsors / limit),
      count: rows.length,
      data: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ response_status: "500", response_message: "Failed to fetch sponsors" });
  }
};

// Get one Sponsor by ID
exports.getSponsor = async (req, res) => {
  const id = parseInt(req.params.id);
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Fetch sponsor by ID
    const [rows] = await db.query('SELECT * FROM tbl_sponsorer WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        response_status: "404",
        response_message: "Sponsor not found"
      });
    }

    // Find the position of this sponsor in the table (assuming ORDER BY id ASC)
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_sponsorer WHERE id <= ?',
      [id]
    );
    const position = positionResult[0].position;
    const page = Math.ceil(position / limit);

    // Get total number of sponsors
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_sponsorer');
    const totalSponsors = countResult[0].count;

    res.status(200).json({
      response_status: "200",
      response_message: "Fetched sponsor",
      details: `Sponsor with ID ${id} fetched`,
      total: totalSponsors,
      page: page, 
      totalPages: Math.ceil(totalSponsors / limit),
      data: rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Error fetching sponsor"
    });
  }
};


// Add a Sponsor
exports.addSponsor = async (req, res) => {
  const data = req.body;
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Insert sponsor
    const [result] = await db.query('INSERT INTO tbl_sponsorer SET ?', data);
    const insertedId = result.insertId;

    // Find the position of this inserted sponsor
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_sponsorer WHERE id <= ?',
      [insertedId]
    );
    const position = positionResult[0].position;

    // Calculate page number
    const page = Math.ceil(position / limit);

    // Get total number of sponsors
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_sponsorer');
    const totalSponsors = countResult[0].count;

    // Fetch data for that page
    const offset = (page - 1) * limit;
    const [rows] = await db.query(
      'SELECT * FROM tbl_sponsorer LIMIT ? OFFSET ?',
      [limit, offset]
    );


    res.status(201).json({
      response_status: "201",
      response_message: "Sponsor added successfully",
      total: totalSponsors,
      page: page,
      totalPages: Math.ceil(totalSponsors / limit),
      count: rows.length,
      data: { id: insertedId, ...data },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Failed to add sponsor"
    });
  }
};


// Update a Sponsor
exports.updateSponsor = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const limit = parseInt(req.query.limit) || 10;

  try {
    // Get the original sponsor data before update
    const [originalRows] = await db.query('SELECT * FROM tbl_sponsorer WHERE id = ?', [id]);

    if (originalRows.length === 0) {
      return res.status(404).json({
        response_status: "404",
        response_message: "Sponsor not found"
      });
    }

    const originalData = originalRows[0];

    // Perform update
    const [result] = await db.query('UPDATE tbl_sponsorer SET ? WHERE id = ?', [data, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        response_status: "404",
        response_message: "Sponsor not found or no changes made"
      });
    }

    // Fetch the updated sponsor
    const [updatedRows] = await db.query('SELECT * FROM tbl_sponsorer WHERE id = ?', [id]);
    const updatedData = updatedRows[0];

    // Calculate updated fields
    const updatedFields = [];
    for (const key in data) {
      if (data.hasOwnProperty(key) && data[key] !== originalData[key]) {
        updatedFields.push(`${key}: "${originalData[key]}" → "${data[key]}"`);
      }
    }

    // Calculate page number
    const [positionResult] = await db.query(
      'SELECT COUNT(*) AS position FROM tbl_sponsorer WHERE id <= ?',
      [id]
    );
    const position = positionResult[0].position;
    const page = Math.ceil(position / limit);

    // Get total sponsor count
    const [countResult] = await db.query('SELECT COUNT(*) AS count FROM tbl_sponsorer');
    const totalSponsors = countResult[0].count;

    res.status(200).json({
      response_status: "200",
      response_message: "Sponsor updated successfully",
      details: updatedFields.length > 0
        ? `Updated fields: ${updatedFields.join(', ')}`
        : 'No actual changes in values.',
      total: totalSponsors,
      page: page,
      totalPages: Math.ceil(totalSponsors / limit),
      data: updatedData
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      response_status: "500",
      response_message: "Failed to update sponsor"
    });
  }
};



// Delete a Sponsor
exports.deleteSponsor = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await db.query('DELETE FROM tbl_sponsorer WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ response_status: "404", response_message: "Sponsor not found" });
    }
    res.status(200).json({ response_status: "200", response_message: "Sponsor deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ response_status: "500", response_message: "Failed to delete sponsor" });
  }
};
