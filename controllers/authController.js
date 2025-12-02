const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const signupSchema = require('../validation/signupValidation');

// Utility: Safe wrapper for async functions
const asyncHandler = require('../utils/asyncHandler');

// ---------------------------------------------
// SHOW SIGNUP PAGE
// ---------------------------------------------
exports.showSignup = (req, res) => {
  res.render('auth/signup', {
    title: 'Signup',
    old: {},
    error_msg: []
  });
};

// ---------------------------------------------
// SHOW LOGIN PAGE
// ---------------------------------------------
exports.showLogin = (req, res) => {
  const message = req.query.msg || null;

  if (message) req.flash('success_msg', message);

  res.render('auth/login', {
    title: 'Login',
    error_msg: []
  });
};

// ---------------------------------------------
// HANDLE SIGNUP
// ---------------------------------------------
exports.signupUser = asyncHandler(async (req, res) => {
  req.body.terms = req.body.terms === 'on'; // checkbox handling

  // Validate form data
  const { error } = signupSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map(err => err.message);
    return res.render('auth/signup', {
      title: 'Signup',
      error_msg: messages,
      old: req.body
    });
  }

  const { username, mobile, email, city, password, role } = req.body;

  // Check if username already exists
  const userByUsername = await User.findOne({ username });
  if (userByUsername) {
    return res.render('auth/signup', {
      title: 'Signup',
      error_msg: ['This username is already used. Please enter a new one.'],
      old: req.body
    });
  }

  // Check if email exists (if provided)
  if (email) {
    const userByEmail = await User.findOne({ email });
    if (userByEmail) {
      return res.render('auth/signup', {
        title: 'Signup',
        error_msg: ['Email is already registered.'],
        old: req.body
      });
    }
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUser = new User({
    username,
    mobile,
    email,
    city,
    password: hashedPassword,
    role
  });

  await newUser.save();

  // Save user in session
  req.session.user = {
    _id: newUser._id,
    username: newUser.username,
    email: newUser.email,
    mobile: newUser.mobile,
    city: newUser.city,
    role: newUser.role
  };

  req.flash('success_msg', `Welcome, ${newUser.username}!`);
  res.redirect('/');
});

// ---------------------------------------------
// HANDLE LOGIN
// ---------------------------------------------
exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user using email OR username
  const user = await User.findOne({
    $or: [{ email }, { username: email }]
  });

  if (!user) {
    req.flash('error_msg', 'User not found! Please signup first.');
    return res.redirect('/login');
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    req.flash('error_msg', 'Incorrect password. Try again.');
    return res.redirect('/login');
  }

  // Save logged-in user
  req.session.user = {
    _id: user._id,
    username: user.username,
    email: user.email,
    mobile: user.mobile,
    city: user.city,
    role: user.role
  };

  // ROLE-based redirection
  if (user.role === 'customer') {
    req.flash('success_msg', `Dear ${user.username}, welcome to the Marketplace!`);
    return res.redirect('/marketplace');
  }

  if (user.role === 'farmer') {
    req.flash('success_msg', `Welcome back, ${user.username}!`);
    return res.redirect('/');
  }

  // Fallback (if roles extended)
  res.redirect('/');
});

// ---------------------------------------------
// HANDLE LOGOUT
// ---------------------------------------------
exports.logoutUser = (req, res) => {
  if (!req.session.user) {
    req.flash('warning_msg', 'You are already logged out.');
    return res.redirect('/login');
  }

  req.flash('success_msg', 'Logged out successfully!');

  req.session.destroy(err => {
    if (err) {
      console.error('Session destroy error:', err);
      req.flash('error_msg', 'Something went wrong. Try again.');
      return res.redirect('/');
    }
    res.redirect('/login');
  });
};
