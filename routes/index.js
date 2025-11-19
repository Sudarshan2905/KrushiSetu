const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/authMiddleware');
const { blockCustomerHome } = require('../middleware/accessMiddleware');

router.get('/', ensureAuthenticated, blockCustomerHome, (req, res) => {
  const user = req.session.user;

  res.render('home', { 
    title: 'Home | KrushiSetu',
    username: user.username,
    role: user.role,
    success_msg: req.flash('success_msg'),
    error_msg: req.flash('error_msg'),
    warning_msg: req.flash('warning_msg')
  });
});

// Change Language
router.get('/lang/:lng', (req, res) => {
    const lang = req.params.lng;

    // Save selected language in session
    req.session.language = lang;

    // Redirect back to same page
    const backURL = req.header('Referer') || '/';
    res.redirect(backURL);
});


module.exports = router;
