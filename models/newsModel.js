const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  content: {
    type: String,
    required: true
  },

  category: {                     // ✅ ADD THIS
    type: String,
    enum: ["Market", "Weather", "Government", "Technology", "General"],
    default: "General"
  },

  image: {
    type: String
  },

  source: {
    type: String,
    default: "KrushiSetu"
  },

  publishedAt: {
    type: Date,
    default: Date.now
  },

  language: {
    type: String,
    enum: ["en", "hi", "mr"],
    default: "en"
  }

}, { timestamps: true });

module.exports = mongoose.model('News', newsSchema);