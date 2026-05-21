const express = require('express');
const router = express.Router();
const languageController = require('../controllers/languageController');

// Set language
router.get('/set-language/:lang', languageController.setLanguage);

// Show language selection page
router.get('/select-language', languageController.showLanguagePage);

module.exports = router;