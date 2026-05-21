const mongoose = require('mongoose');
const Feedback = require('../models/Feedback');

mongoose.connect('mongodb://127.0.0.1:27017/krushisetu');

const seedData = [
  {
    name: "Akash Mane",
    rating: 4,
    message: "Very helpful app. Easy to use."
  },
  {
    name: "Yash Ghogare",
    rating: 4,
    message: "Selling products is easier now."
  },
  {
    name: "Shubham Herwade",
    rating: 3,
    message: "Good app but sometime loading take more time."
  },
  {
    name: "Shraddha Patil",
    rating: 4,
    message: "Simple design. Easy to understand."
  },
  {
    name: "Smruti Shinde",
    rating: 3,
    message: "Good info about schemes but not full info."
  },
  {
    name: "Aniket Mohite",
    rating: 4,
    message: "Side business ideas are useful."
  },
  {
    name: "Abhishek Ghat",
    rating: 5,
    message: "Very useful for farmers."
  },
  {
    name: "Kedar Ghunake",
    rating: 4,
    message: "Market price info is good."
  },
  {
    name: "Swayam Rudravar",
    rating: 5,
    message: "Helpful app for farming."
  },
  {
    name: "Gajanan Adane",
    rating: 4,
    message: "Easy language. I like it."
  }
];

const seedDB = async () => {
  await Feedback.deleteMany(); // optional (clear old data)
  await Feedback.insertMany(seedData);
  console.log("✅ Dummy feedback added");
  mongoose.connection.close();
};

seedDB();