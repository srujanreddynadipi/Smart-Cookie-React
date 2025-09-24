const express = require('express');
const router = express.Router();

const schoolAdminController = require('../controllers/schoolAdminController');
const sponsorController = require('../controllers/sponsorController');

// School Admin Routes
router.get('/school-admin', schoolAdminController.getAllSchoolAdmins);
router.get('/school-admin/:id', schoolAdminController.getSchoolAdmin);
router.post('/school-admin', schoolAdminController.addSchoolAdmin);
router.put('/school-admin/:id', schoolAdminController.updateSchoolAdmin);
router.delete('/school-admin/:id', schoolAdminController.deleteSchoolAdmin);

// Sponsor Routes
router.get('/sponsor', sponsorController.getAllSponsors);
router.get('/sponsor/:id', sponsorController.getSponsor);
router.post('/sponsor', sponsorController.addSponsor);
router.put('/sponsor/:id', sponsorController.updateSponsor);
router.delete('/sponsor/:id', sponsorController.deleteSponsor);

module.exports = router;
