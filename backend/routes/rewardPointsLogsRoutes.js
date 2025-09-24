const express = require("express");
const router = express.Router();
const { getStudentPoints } = require("../controllers/rewardPointsLogsController");


router.post("/reward_points", getStudentPoints);

module.exports = router;
