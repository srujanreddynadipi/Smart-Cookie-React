const db = require('../db/db');

exports.acceptCoupon = async (req, res) => {
  const { sponsor_cp_id, sp_id } = req.body;

  // Check if inputs are not empty
  if (!sponsor_cp_id || !sp_id) {
    return res.status(400).json({
      responseStatus: 1000,
      responseMessage: "Invalid Input",
      posts: null
    });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // First, get the coupon details including for_points value
    const [couponRows] = await connection.query(
      `SELECT for_points, sponsor_id, used_flag 
       FROM tbl_selected_vendor_coupons 
       WHERE id = ? AND sponsor_id = ?`,
      [sponsor_cp_id, sp_id]
    );

    // Check if coupon exists
    if (couponRows.length === 0) {
      await connection.rollback();
      return res.status(204).json({
        responseStatus: 204,
        responseMessage: "No Response",
        posts: null
      });
    }

    const coupon = couponRows[0];

    // Check if coupon is already used
    if (coupon.used_flag === 'used') {
      await connection.rollback();
      return res.status(409).json({
        responseStatus: 409,
        responseMessage: "Coupon already used",
        posts: null
      });
    }

    // Update the coupon usage flag
    const [updateResult] = await connection.query(
      `UPDATE tbl_selected_vendor_coupons 
       SET used_flag = 'used' 
       WHERE id = ? AND sponsor_id = ?`,
      [sponsor_cp_id, sp_id]
    );

    if (updateResult.affectedRows === 0) {
      await connection.rollback();
      return res.status(204).json({
        responseStatus: 204,
        responseMessage: "No Response",
        posts: null
      });
    }

    // Update sponsor points - add for_points to sponsor_contribution_points_earned
    await connection.query(
      `UPDATE tbl_sponsorer 
       SET sponsor_contribution_points_earned = COALESCE(sponsor_contribution_points_earned, 0) + ? 
       WHERE id = ?`,
      [coupon.for_points, coupon.sponsor_id]
    );

    await connection.commit();

    return res.status(200).json({
      responseStatus: 200,
      responseMessage: "OK",
      posts: "Accepted",
      pointsAwarded: coupon.for_points
    });

  } catch (error) {
    await connection.rollback();
    console.error('Error accepting coupon:', error);
    return res.status(500).json({
      responseStatus: 500,
      responseMessage: "Internal Server Error",
      posts: null
    });
  } finally {
    connection.release();
  }
};