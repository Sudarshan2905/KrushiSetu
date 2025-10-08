const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/authMiddleware');

router.get('/', ensureAuthenticated, (req, res) => {
  const user = req.session.user;

  res.render('./Card/home', { 
    title: 'Home | KrushiSetu',
    username: user.username,
    role: user.role,
    success_msg: req.flash('success_msg'),
    error_msg: req.flash('error_msg'),
    warning_msg: req.flash('warning_msg')
  });
});

module.exports = router;
