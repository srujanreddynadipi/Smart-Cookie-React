const express = require('express');
const router = express.Router();
const clubsController = require('../controllers/clubsController');

// Routes for clubs
router.get('/clubs', clubsController.getAllClubs);
router.post('/clubs', clubsController.addClub);
router.put('/clubs/:id', clubsController.updateClub);
router.delete('/clubs/:id', clubsController.deleteClub);
router.get('/clubs/search', clubsController.getClub);


module.exports = router;