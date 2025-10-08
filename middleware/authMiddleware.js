// middleware/authMiddleware.js
module.exports = {
  ensureAuthenticated: (req, res, next) => {
    if (req.session.user) {
      // User is logged in, allow access
      return next();
    } else {
      // Not logged in
      // req.flash('sucess_msg', 'Please login first!');
      res.redirect('/login');
    }
  }
};


// ✅ Allow only farmer to access certain modules
exports.ensureFarmer = (req, res, next) => {
  if (req.session.user && req.session.user.role === 'farmer') return next();
  req.flash('warning_msg', 'Access restricted to farmers only.');
  res.redirect('/');
};
