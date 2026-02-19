require("dotenv").config();
const mongoose = require("mongoose");
const SideBusiness = require("../models/SideBusiness");

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for seeding 🌱"))
  .catch(err => console.log(err));

const seedData = [
  {
    title: "Small Scale Dairy Farming",
    category: "Dairy",
    investmentRequired: "₹60,000 – ₹1.5 lakh",
    expectedMonthlyIncome: "₹20,000 – ₹40,000",
    description: "Milk production using 2–3 cows. Provides daily income and organic manure benefits.",
    difficultyLevel: "Medium",
    governmentSubsidyAvailable: true,
    subsidyDetails: "NABARD Dairy Entrepreneurship Development Scheme (DEDS) – 25% to 33% subsidy available."
  },
  {
    title: "Poultry Farming (Broiler)",
    category: "Poultry",
    investmentRequired: "₹50,000 – ₹2 lakh",
    expectedMonthlyIncome: "₹25,000 – ₹50,000",
    description: "Short 45-day cycle broiler farming suitable for small land farmers.",
    difficultyLevel: "Medium",
    governmentSubsidyAvailable: true,
    subsidyDetails: "NABARD Poultry Venture Capital Fund – 25% subsidy for general category farmers."
  },
  {
    title: "Mushroom Farming",
    category: "Mushroom",
    investmentRequired: "₹30,000 – ₹80,000",
    expectedMonthlyIncome: "₹20,000 – ₹60,000",
    description: "Indoor mushroom cultivation requiring small space and low water.",
    difficultyLevel: "Easy",
    governmentSubsidyAvailable: true,
    subsidyDetails: "National Horticulture Board (NHB) – 40% subsidy for mushroom cultivation units."
  },
  {
    title: "Beekeeping (Apiculture)",
    category: "Beekeeping",
    investmentRequired: "₹40,000 – ₹1 lakh",
    expectedMonthlyIncome: "₹15,000 – ₹40,000",
    description: "Honey production plus crop pollination benefits.",
    difficultyLevel: "Easy",
    governmentSubsidyAvailable: true,
    subsidyDetails: "National Beekeeping & Honey Mission – Financial assistance for bee boxes and training."
  },
  {
    title: "Goat Farming",
    category: "Goat Farming",
    investmentRequired: "₹70,000 – ₹2 lakh",
    expectedMonthlyIncome: "₹30,000 – ₹80,000",
    description: "Goat rearing business suitable for dry and semi-arid regions.",
    difficultyLevel: "Medium",
    governmentSubsidyAvailable: true,
    subsidyDetails: "NABARD Integrated Development of Small Ruminants – 25% subsidy support."
  },
  {
    title: "Vermicompost Production",
    category: "Organic",
    investmentRequired: "₹20,000 – ₹50,000",
    expectedMonthlyIncome: "₹15,000 – ₹35,000",
    description: "Organic fertilizer production using earthworms and farm waste.",
    difficultyLevel: "Easy",
    governmentSubsidyAvailable: true,
    subsidyDetails: "Paramparagat Krishi Vikas Yojana (PKVY) – Support for organic inputs and composting."
  },
  {
  title: "Medicinal & Aromatic Plant Cultivation",
  category: "Medicinal",
  investmentRequired: "₹40,000 – ₹1 lakh",
  expectedMonthlyIncome: "₹30,000 – ₹70,000",
  description: "Cultivation of medicinal plants like Ashwagandha, Tulsi, Aloe Vera, and Lemongrass for pharmaceutical and Ayurvedic companies. Requires less water and has growing export demand.",
  difficultyLevel: "Medium",
  governmentSubsidyAvailable: true,
  subsidyDetails: "National Medicinal Plants Board (NMPB) – 30% to 50% subsidy available."
},
{
  title: "Solar Pump Rental Service",
  category: "Agri-Service",
  investmentRequired: "₹1.5 – ₹3 lakh",
  expectedMonthlyIncome: "₹25,000 – ₹60,000",
  description: "Install a solar irrigation pump under subsidy and provide irrigation service to nearby farmers on rental basis for seasonal income.",
  difficultyLevel: "Medium",
  governmentSubsidyAvailable: true,
  subsidyDetails: "PM-KUSUM Scheme – Up to 60% subsidy on solar pump installation."
}
];

async function seedDB() {
  await SideBusiness.deleteMany({});
  await SideBusiness.insertMany(seedData);
  console.log("Side Business Seeded Successfully");
  mongoose.connection.close();
}

seedDB();

module.exports = seedDB;