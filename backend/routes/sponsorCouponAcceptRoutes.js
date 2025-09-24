const express = require('express');
const router = express.Router();
const couponController = require('../controllers/sponsorCouponAcceptController');

// POST /api/coupons/redeem
router.post('/redeem', couponController.acceptCoupon);

module.exports = router;
