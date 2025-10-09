const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

const signupSchema = require('../validation/signupValidation');

// Show signup page
// Show signup page
exports.showSignup = (req, res) => {
  res.render('auth/signup', { 
    title: 'Signup',
    old: {} // <-- Add this so old is always defined
  });
};


// Show login page
exports.showLogin = (req, res) => {
  const msg = req.query.msg || null;
  if (msg) req.flash('success_msg', msg);

  res.render('auth/login', { title: 'Login' });
};

// Handle signup
exports.signupUser = async (req, res) => {
  req.body.terms = req.body.terms === 'on';

  // Validate form
  const { error } = signupSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map(err => err.message);
    return res.render('auth/signup', {
      title: 'Signup',
      error_msg: messages,
      old: req.body // keep previously entered data
    });
  }

  const { username, mobile, email, city, password, role } = req.body;

  try {
    // Check username first
    let userByUsername = await User.findOne({ username });
    if (userByUsername) {
      return res.render('auth/signup', {
        title: 'Signup',
        error_msg: ['Username already exists, please choose another.'],
        old: req.body
      });
    }

    // Check email
    if (email) {
      let userByEmail = await User.findOne({ email });
      if (userByEmail) {
        return res.render('auth/signup', {
          title: 'Signup',
          error_msg: ['Email is already registered.'],
          old: req.body
        });
      }
    }

    // 🔹 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, mobile, email, city, password: hashedPassword, role });
    await user.save();

    // 🔹 Save session
    req.session.user = {
      _id: user._id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      city: user.city,
      role: user.role
    };

    req.flash('success_msg', `Welcome, ${user.username}!`);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('auth/signup', {
      title: 'Signup',
      error_msg: ['Something went wrong. Try again.'],
      old: req.body
    });
  }
};



// Handle login (email OR username)
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({
      $or: [{ email }, { username: email }]
    });

    if (!user) {
      req.flash('error_msg', 'User not found! Please signup first.');
      return res.redirect('/login');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash('error_msg', 'Incorrect password! Try again.');
      return res.redirect('/login');
    }

    // Save session
    req.session.user = {
      _id: user._id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      city: user.city,
      role: user.role
    };

    // 🔹 Redirect based on role
    if (user.role === 'customer') {
      req.flash('success_msg', `Welcome ${user.username}! Redirected to Marketplace.`);
      return res.redirect('/marketplace');
    } else if (user.role === 'farmer') {
      req.flash('success_msg', `Welcome back, ${user.username}!`);
      return res.redirect('/'); // Home for farmers
    } else {
      // Optional: handle other roles
      return res.redirect('/');
    }

  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error logging in. Try again.');
    res.redirect('/login');
  }
};

// Handle logout
exports.logoutUser = (req, res) => {
  if (!req.session.user) {
    req.flash('warning_msg', 'You are already logged out!');
    return res.redirect('/login');
  }

  req.flash('success_msg', 'Logged out successfully!');
  req.session.destroy(err => {
    if (err) {
      console.error('Session destroy error:', err);
      req.flash('error_msg', 'Error logging out. Try again.');
      return res.redirect('/');
    }
    res.redirect('/login');
  });
};
