const express = require('express');
const router = express.Router();

const { getSoftRewards } = require('../controllers/softRewardLogsController');

router.post('/soft_rewards', getSoftRewards);

module.exports = router;
