const mongoose = require("mongoose");

const sideBusinessSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ["Dairy", "Poultry", "Mushroom", "Beekeeping", "Goat Farming", "Organic", "Other","Agri-Service","Medicinal"],
    required: true
  },
  investmentRequired: {
    type: String,
    required: true
  },
  expectedMonthlyIncome: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  difficultyLevel: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Easy"
  },

  // ✅ NEW FIELD
  governmentSubsidyAvailable: {
    type: Boolean,
    default: false
  },

  subsidyDetails: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("SideBusiness", sideBusinessSchema);