module.exports = {
  blockCustomerHome: (req, res, next) => {
    if (req.session.user && req.session.user.role === 'customer') {
      let user=req.session.user;
      req.flash('success_msg', `Dear ${user.username}! Welcome to our Marketplace.`);
      return res.redirect('/marketplace');
    }
    next();
  }
};