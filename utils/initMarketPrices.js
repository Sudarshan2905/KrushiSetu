const mongoose = require("mongoose");
const MarketPrice = require("../models/marketPriceModel");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

const commodities = [
  "Onion", "Tomato", "Potato", "Wheat", "Rice",
  "Cotton", "Soybean", "Tur (Arhar)", "Chana",
  "Maize", "Groundnut", "Sugarcane", "Bajra",
  "Jowar", "Garlic", "Ginger", "Green Chilli",
  "Cabbage", "Brinjal", "Lady Finger",
  "Cauliflower", "Coriander", "Spinach",
  "Apple", "Banana", "Pomegranate"
];

const markets = [
  "Pune", "Mumbai", "Solapur", "Nashik", "Nagpur",
  "Kolhapur", "Sangli", "Aurangabad", "Satara",
  "Ahmednagar", "Latur", "Beed", "Jalgaon",
  "Akola", "Amravati", "Dhule", "Nanded",
  "Parbhani", "Osmanabad", "Wardha",
  "Yavatmal", "Buldhana", "Ratnagiri",
  "Sindhudurg", "Thane"
];

async function seedData() {
  await MarketPrice.deleteMany();

  const dummyData = [];

  for (let i = 0; i < 1200; i++)  {
  // Base realistic commodity price
  const basePrice = Math.floor(Math.random() * 1500) + 800;

  // Keep variation small (₹100–₹200 max difference)
  const variation = Math.floor(Math.random() * 100) + 100; // 100–200

  const min = basePrice;
  const max = basePrice + variation;
  const modal = basePrice + Math.floor(variation / 2);
  const randomDaysAgo = Math.floor(Math.random() * 7);
  const randomDate = new Date();
  randomDate.setDate(randomDate.getDate() - randomDaysAgo);



    dummyData.push({
      commodity: commodities[Math.floor(Math.random() * commodities.length)],
      market: markets[Math.floor(Math.random() * markets.length)],
      minPrice: min,
      maxPrice: max,
      modalPrice: modal,
      date: randomDate
    });
  }

  await MarketPrice.insertMany(dummyData);
  console.log("Dummy Market Prices Inserted ✅");
  process.exit();
}

seedData();