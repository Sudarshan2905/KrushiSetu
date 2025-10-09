module.exports = {
  blockCustomerHome: (req, res, next) => {
    if (req.session.user && req.session.user.role === 'customer') {
      req.flash('error_msg', 'Customers cannot access this page!');
      return res.redirect('/marketplace');
    }
    next();
  }
};