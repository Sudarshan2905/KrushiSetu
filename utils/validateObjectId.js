// utils/validateObjectId.js
const mongoose = require('mongoose');

module.exports = (req, res, next) => {
  const id = req.params.id;
  // allow non-id routes (just guard when id param present)
  if (!id) return next();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    req.flash('error_msg', 'Invalid item identifier.');
    return res.redirect('/marketplace');
  }
  next();
};
