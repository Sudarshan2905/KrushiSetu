
const mongoose = require("mongoose");
const MarketPrice = require("../models/marketPriceModel");
require("dotenv").config();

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
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    const dummyData = [];

    // December 1 to December 18, 2026
    const startDate = new Date(2026, 11, 1);
    const endDate = new Date(2026, 11, 18);

    for (let i = 0; i < 1200; i++) {

      const commodity =
        commodities[Math.floor(Math.random() * commodities.length)];

      const market =
        markets[Math.floor(Math.random() * markets.length)];

      const basePrice = Math.floor(Math.random() * 1500) + 800;

      const variation = Math.floor(Math.random() * 100) + 100;

      const min = basePrice;
      const max = basePrice + variation;
      const modal = Math.floor((min + max) / 2);

      // Random date in December
      const randomDate = new Date(
        startDate.getTime() +
        Math.random() * (endDate.getTime() - startDate.getTime())
      );

      dummyData.push({
        commodity,
        market,
        minPrice: min,
        maxPrice: max,
        modalPrice: modal,
        date: randomDate
      });
    }

    await MarketPrice.deleteMany({});
    console.log("Existing market price data deleted!");
    
    // IMPORTANT: Existing records will NOT be deleted.
    await MarketPrice.insertMany(dummyData);

    console.log("December 2026 data inserted successfully!");
    console.log("Total records inserted:", dummyData.length);

  } catch (error) {
    console.error("Error inserting market prices:", error);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

seedData();
