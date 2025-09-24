const pool = require("../db/db");

exports.getStudentPoints = async (req, res) => {
  try {
    const { stud_id, offset = 0, limit = 10 } = req.body;

    if (!stud_id) {
      return res.status(400).json({
        responseStatus: 1000,
        responseMessage: "Invalid Input",
        posts: null,
      });
    }

    const [studentRows] = await pool.query(
      "SELECT std_PRN, school_id FROM tbl_student WHERE id = ?",
      [stud_id]
    );

    if (studentRows.length === 0) {
      return res.status(404).json({
        responseStatus: 204,
        responseMessage: "Student Not Found",
        posts: null,
      });
    }

    const { std_PRN, school_id } = studentRows[0];

    // 2. Fetch points log
    const query = `
      SELECT sp.sc_entites_id, sp.id, sp.sc_point, sp.subject_id, 
             sp.sc_studentpointlist_id, t.t_complete_name, sp.point_date,
             (SELECT method_name FROM tbl_method WHERE id = sp.method) AS method,
             sp.activity_type,
             IF(
               sp.activity_type = 'subject',
               (SELECT subject 
                  FROM tbl_school_subject sub 
                  WHERE sub.id = sp.subject_id AND school_id = ? 
                  LIMIT 1),
               (SELECT sc_list 
                  FROM tbl_studentpointslist std 
                  WHERE std.sc_id = sp.sc_studentpointlist_id AND school_id = ? 
                  LIMIT 1)
             ) AS sc_list
      FROM tbl_student_point sp
      LEFT JOIN tbl_teacher t 
        ON sp.sc_teacher_id = t.t_id 
       AND sp.school_id = t.school_id
      WHERE sp.sc_stud_id = ?
        AND sp.school_id = ?
        AND (
             (sp.sc_entites_id = '102' AND (sp.type_points='green_Point' OR sp.type_points='Greenpoint'))
             OR (sp.sc_entites_id = '103' AND (sp.type_points='green_Point' OR sp.type_points='Greenpoint'))
             OR sp.sc_entites_id = '105'
        )
      ORDER BY sp.id DESC
      LIMIT ? OFFSET ?;
    `;

    const [rows] = await pool.query(query, [
      school_id,
      school_id,
      std_PRN,
      school_id,
      limit,
      offset,
    ]);

    // 3. Handle no records
    if (rows.length === 0) {
      return res.status(200).json({
        responseStatus: offset === 0 ? 204 : 224,
        responseMessage: offset === 0 ? "No Record found" : "End of Records",
        posts: null,
      });
    }

    // 4. Format results
    const posts = rows.map((row) => {
      let t_name = "";
      let method = row.method;

      if (row.sc_entites_id === 103) {
        t_name = row.t_complete_name;
      } else if (row.sc_entites_id === 102) {
        t_name = "School Admin";
        method = "No Method for school admin";
      } else if (row.sc_entites_id === 111) {
        t_name = row.t_complete_name;
      }

      return {
        id: row.id,
        total_point: row.sc_point,
        sc_studentpointlist_id: row.sc_studentpointlist_id,
        t_name,
        Date: row.point_date,
        method,
        activity_type: row.activity_type,
        sc_list: row.sc_list,
        subject_id: row.subject_id,
      };
    });

    return res.status(200).json({
      responseStatus: 200,
      responseMessage: "OK",
      posts,
    });
  } catch (err) {
    console.error("Error fetching student points:", err);
    return res.status(500).json({
      responseStatus: 500,
      responseMessage: "Internal Server Error",
      posts: null,
    });
  }
};
