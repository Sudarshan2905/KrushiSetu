// controllers/homeController.js

exports.showHome = (req, res) => {
  const user = req.session.user || {};

  res.render('home', {
    title: 'Home | KrushiSetu',
    username: user.username || '',
    role: user.role || '',
  });
};

// Change language
exports.changeLanguage = (req, res) => {
  const lang = req.params.lng;

  // Save the selected language
  req.session.language = lang;

  // Go back to the page user was on
  const backURL = req.header('Referer') || '/';
  res.redirect(backURL);
};
