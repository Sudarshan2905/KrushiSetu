const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/authMiddleware');
const { blockCustomerHome } = require('../middleware/accessMiddleware');

const homeController = require('../controllers/homeController');



// Home Page (Farmers only)
router.get('/', ensureAuthenticated, blockCustomerHome, homeController.showHome);

// Change Language
router.get('/lang/:lng', homeController.changeLanguage);



module.exports = router;
