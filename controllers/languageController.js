exports.showLanguagePage = (req, res) => {
  res.render('language');
};

exports.setLanguage = (req, res) => {
  const lang = req.params.lang;

  // Store in session
  req.session.language = lang;

//   console.log("Language selected:", lang);

  // Redirect after selection
  res.redirect('/login');  // OR '/' based on your flow
};