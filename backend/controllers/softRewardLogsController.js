const pool = require("../db/db");

exports.getSoftRewards = async (req, res) => {
  try {
    const { stud_prn, user_type, offset = 0, limit = 10 } = req.body;

    if (!stud_prn || !user_type) {
      return res.status(400).json({
        responseStatus: 1000,
        responseMessage: "Invalid Input",
        posts: null,
      });
    }

    // First, fetch school_id from tbl_student using stud_prn
    const [studentRows] = await pool.query(
      "SELECT school_id FROM tbl_student WHERE std_PRN = ?",
      [stud_prn]
    );

    if (studentRows.length === 0) {
      return res.status(404).json({
        responseStatus: 204,
        responseMessage: "Student Not Found",
        posts: null,
      });
    }

    const school_id = studentRows[0].school_id;
    const site = process.env.SITE_URL || "http://localhost:5000";

    let query;
    let values;

    if (
      ["Spectator", "spectator", "Volunteer", "volunteer", "Coach", "coach", "Parent", "parent", "Player", "player"].includes(user_type)
    ) {
      query = `
        SELECT r.imagepath, r.rewardType, s.point, s.date 
        FROM softreward r
        JOIN purcheseSoftreward s 
          ON r.softrewardId = s.reward_id
        WHERE s.userType = ? 
          AND s.user_id = ? 
          AND s.school_id = ?
        ORDER BY s.id DESC
        LIMIT ? OFFSET ?
      `;
      values = [user_type, stud_prn, school_id, limit, offset];
    } else {
      query = `
        SELECT r.imagepath, r.rewardType, s.point, s.date 
        FROM softreward r
        JOIN purcheseSoftreward s 
          ON r.softrewardId = s.reward_id AND r.user = s.userType
        WHERE s.userType = ? 
          AND s.user_id = ? 
          AND s.school_id = ?
        ORDER BY s.id DESC
        LIMIT ? OFFSET ?
      `;
      values = [user_type, stud_prn, school_id, limit, offset];
    }

    const [rows] = await pool.query(query, values);

    if (rows.length === 0) {
      return res.status(200).json({
        responseStatus: offset === 0 ? 204 : 224,
        responseMessage: offset === 0 ? "No Record Found" : "End Of Records",
        posts: null,
      });
    }

    const posts = rows.map((data) => ({
      imagepath: data.imagepath
        ? `${site}/core/${data.imagepath}`
        : `${site}/Assets/images/avatar/avatar_2x.png`,
      rewardType: data.rewardType,
      point: data.point,
      date: data.date,
    }));

    return res.status(200).json({
      responseStatus: 200,
      responseMessage: "OK",
      posts,
    });
  } catch (err) {
    console.error("Error fetching rewards:", err);
    return res.status(500).json({
      responseStatus: 500,
      responseMessage: "Internal Server Error",
      posts: null,
    });
  }
};