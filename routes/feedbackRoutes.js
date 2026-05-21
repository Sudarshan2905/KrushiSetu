const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');

// About page (GET)
router.get('/about', feedbackController.getAboutPage);

// Add feedback (POST)
router.post('/feedback', feedbackController.addFeedback);

module.exports = router;