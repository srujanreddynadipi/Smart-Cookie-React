const express = require('express');
const router = express.Router();
const sponsorController = require('../controllers/sponsorProfileSummaryController');

// Single GET route with optional query parameters for filtering
router.get('/summary', sponsorController.getSponsorList);

module.exports = router;