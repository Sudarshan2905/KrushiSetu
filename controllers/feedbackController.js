const Feedback = require('../models/Feedback');

// Show About Page + Feedback
exports.getAboutPage = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    res.render('about', { feedbacks });
  } catch (err) {
    console.error(err);
    res.render('about', { feedbacks: [] });
  }
};

// Add Feedback
exports.addFeedback = async (req, res) => {
  try {
    const { name, rating, message } = req.body;

    await Feedback.create({ name, rating, message });

    res.redirect('/about');
  } catch (err) {
    console.error(err);
    res.redirect('/about');
  }
};