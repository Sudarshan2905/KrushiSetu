const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const username = req.session.user ? req.session.user.username : null;

  res.render('govt', { 
    title: 'Market | KrushiSetu',
    username,
    success_msg: req.flash('success_msg'),
    error_msg: req.flash('error_msg'),
    warning_msg: req.flash('warning_msg')
  });
});

module.exports = router;
