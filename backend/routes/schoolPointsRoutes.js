const express = require('express');
const router = express.Router();
const {
  addSchoolPoints,
  getSchoolPointsHistory,
  getSchoolTotalPoints,
  getAllSchoolsPoints
} = require('../controllers/schoolPointsController');

// Add points to a school
router.post("/:id/add-points", addSchoolPoints);

// Points history of a school
router.get("/:id/history", getSchoolPointsHistory);

// Total points of a school
router.get("/:id/total", getSchoolTotalPoints);

// all school points
router.get("/points/all", getAllSchoolsPoints);


module.exports = router;
