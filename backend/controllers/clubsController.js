const db = require('../db/db');

// Get all clubs
exports.getAllClubs = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tbl_club');
        res.status(200).json({
            response_status: "200",
            response_message: "Fetched data successfully",
            details: `${rows.length} clubs fetched`,
            data: rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            response_status: "500",
            response_message: "Failed to fetch clubs"
        });
    }
};

// Search clubs
exports.getClub = async (req, res) => {
    const { club_id, club_name, club_school_name } = req.query;

    const conditions = [];
    const params = [];

    if (club_id) {
        conditions.push('club_id = ?');
        params.push(club_id);
    }
    if (club_name) {
        conditions.push('club_name = ?');
        params.push(club_name);
    }
    if (club_school_name) {
        conditions.push('club_school_name = ?');
        params.push(club_school_name);
    }

    if (conditions.length === 0) {
        return res.status(400).json({
            response_status: "400",
            response_message: 'Please provide club_id, club_name, or club_school_name as query parameters.'
        });
    }

    const query = `SELECT * FROM tbl_club WHERE ${conditions.join(' OR ')}`;

    try {
        const [rows] = await db.query(query, params);

        if (rows.length === 0) {
            return res.status(404).json({
                response_status: "404",
                response_message: 'No matching club found.'
            });
        }

        res.status(200).json({
            response_status: "200",
            response_message: "Fetched data successfully",
            details: `${rows.length} clubs fetched`,
            data: rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            response_status: "500",
            response_message: "Failed to fetch clubs"
        });
    }
};

// Add a new club
exports.addClub = async (req, res) => {
    const fields = [
        "club_id", "school_id", "club_name", "club_school_name", "club_description",
        "club_category_id", "club_status", "club_president", "club_vice_president",
        "club_mentor", "club_contact_number", "club_contact_email", "club_location",
        "club_img_path", "clubBudget", "PrimarySponsor", "club_president_entity_id",
        "club_mentor_entity_id", "club_mentor_id", "club_president_prn", "club_president_id"
    ];

    const clubData = {};

    fields.forEach(field => {
        if (req.body[field] !== undefined) {
            clubData[field] = req.body[field];
        }
    });

    clubData.created_on = new Date();

    try {
        const [result] = await db.query('INSERT INTO tbl_club SET ?', clubData);
        res.status(201).json({
            response_status: "201",
            response_message: "Club added successfully",
            data: { id: result.insertId, ...clubData }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            response_status: "500",
            response_message: "Failed to add club"
        });
    }
};

// Update existing club
exports.updateClub = async (req, res) => {
    const clubId = req.params.id;

    if (isNaN(clubId)) {
        return res.status(400).json({
            response_status: "400",
            response_message: 'Invalid club ID.'
        });
    }

    const fields = [
        "club_name", "club_school_name", "club_description", "club_category_id",
        "club_status", "club_president", "club_vice_president", "club_mentor",
        "club_contact_number", "club_contact_email", "club_location",
        "club_img_path", "clubBudget", "PrimarySponsor", "club_president_entity_id",
        "club_mentor_entity_id", "club_mentor_id"
    ];

    const clubData = {};

    fields.forEach(field => {
        if (req.body[field] !== undefined) {
            clubData[field] = req.body[field];
        }
    });

    if (Object.keys(clubData).length === 0) {
        return res.status(400).json({
            response_status: "400",
            response_message: 'No fields provided for update.'
        });
    }

    clubData.updated_date = new Date();

    try {
        const [result] = await db.query('UPDATE tbl_club SET ? WHERE club_id = ?', [clubData, clubId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                response_status: "404",
                response_message: 'Club not found.'
            });
        }

        const [updatedClubRows] = await db.query('SELECT * FROM tbl_club WHERE club_id = ?', [clubId]);
        const updatedClub = updatedClubRows[0];

        res.status(200).json({
            response_status: "200",
            response_message: "Club updated successfully",
            data: updatedClub
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            response_status: "500",
            response_message: 'Failed to update club'
        });
    }
};

// Delete club
exports.deleteClub = async (req, res) => {
    const clubId = req.params.id;

    if (isNaN(clubId)) {
        return res.status(400).json({
            response_status: "400",
            response_message: 'Invalid club ID.'
        });
    }

    try {
        const [result] = await db.query('DELETE FROM tbl_club WHERE club_id = ?', [clubId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                response_status: "404",
                response_message: 'Club not found.'
            });
        }

        res.status(200).json({
            response_status: "200",
            response_message: 'Club deleted successfully'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            response_status: "500",
            response_message: 'Failed to delete club'
        });
    }
};
