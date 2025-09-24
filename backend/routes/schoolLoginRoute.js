const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/schoolLoginController');

// School admin Login
router.post('/school-login', authCtrl.login);

module.exports = router;
