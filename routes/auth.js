const express = require('express');
const router = express.Router();
const { showSignup, showLogin, signupUser, loginUser, logoutUser } = require('../controllers/authController');

// Signup page
router.get('/signup', showSignup);
router.post('/signup', signupUser);

// Login page
router.get('/login', showLogin);
router.post('/login', loginUser);

// Logout
router.get('/logout', logoutUser);

module.exports = router;
