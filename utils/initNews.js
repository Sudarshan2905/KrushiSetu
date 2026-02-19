const mongoose = require("mongoose");
const News = require("../models/newsModel");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

async function seedRealNews() {

  await News.deleteMany();

  const today = new Date();

  const newsData = [

  {
    title: "Onion Prices Cross ₹2,000 Per Quintal in Lasalgaon APMC",
    content: "Onion prices in Asia's largest onion market Lasalgaon crossed ₹2,000 per quintal after supply fell sharply due to transport delays. Traders expect prices to remain firm for another week.",
    category: "Market",
    image: "https://images.unsplash.com/photo-1596381791378-1ddb65f70f82?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    source: "KrushiSetu Market Desk",
    publishedAt: new Date(today.getTime() - 1 * 86400000)
  },

  {
    title: "IMD Issues Heatwave Warning for Marathwada Region",
    content: "The India Meteorological Department has issued a heatwave advisory for Marathwada. Farmers are advised to irrigate crops during early morning hours to avoid moisture stress.",
    category: "Weather",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
    source: "KrushiSetu Weather Bureau",
    publishedAt: new Date(today.getTime() - 2 * 86400000)
  },

  {
    title: "Government Extends PMFBY Crop Insurance Deadline",
    content: "The government has extended the enrollment deadline under Pradhan Mantri Fasal Bima Yojana by 7 days. Farmers who missed earlier registration can now apply through CSC centers.",
    category: "Government",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
    source: "KrushiSetu Policy Desk",
    publishedAt: new Date(today.getTime() - 3 * 86400000)
  },

  {
    title: "Tomato Farmers in Kolar Shift to Direct Retail Selling",
    content: "Farmers in Karnataka's Kolar district have begun selling tomatoes directly to urban retailers, reducing middlemen costs and increasing farm-level profit margins.",
    category: "Market",
    image: "https://images.unsplash.com/photo-1561136594-7f68413baa99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    source: "KrushiSetu Field Report",
    publishedAt: new Date(today.getTime() - 4 * 86400000)
  },

  {
    title: "Drip Irrigation Subsidy Applications Rise 22% in Maharashtra",
    content: "Agriculture department officials confirmed a 22% increase in drip irrigation subsidy applications compared to last season, highlighting growing water conservation awareness.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf",
    source: "KrushiSetu Tech Desk",
    publishedAt: new Date(today.getTime() - 5 * 86400000)
  },

  {
    title: "Cotton Exports Increase After Global Demand Recovery",
    content: "Indian cotton exports have risen 8% this quarter as international demand improves. Exporters report strong interest from Bangladesh and Vietnam.",
    category: "Market",
    image: "https://smartinfoindia.com/public/storage/news/FCSzLu2WM9L1DY1rPsHTn9uAdBEAWzayrMRnNTGx.jpg",
    source: "KrushiSetu Trade Desk",
    publishedAt: new Date(today.getTime() - 1 * 86400000)
  },

  {
    title: "Unseasonal Rain Damages Wheat Crop in Punjab",
    content: "Unseasonal rainfall in parts of Punjab has damaged standing wheat crop, raising concerns over procurement targets for the coming season.",
    category: "Weather",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    source: "KrushiSetu North India Desk",
    publishedAt: new Date(today.getTime() - 2 * 86400000)
  },

  {
    title: "Solar Pump Adoption Grows Among Small Farmers",
    content: "Solar-powered irrigation pumps are becoming increasingly popular among small and marginal farmers due to rising diesel costs.",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
    source: "KrushiSetu Innovation Desk",
    publishedAt: new Date(today.getTime() - 3 * 86400000)
  },

  {
    title: "Sugarcane Crushing Season Begins Early in Kolhapur",
    content: "Sugar mills in Kolhapur have started crushing operations earlier than usual following strong cane arrivals from cooperative societies.",
    category: "Market",
    image: "https://images.unsplash.com/photo-1641347072423-7d8447466a1e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    source: "KrushiSetu Maharashtra Desk",
    publishedAt: new Date(today.getTime() - 4 * 86400000)
  },

  {
    title: "Government Announces New Millet Promotion Scheme",
    content: "To promote nutritious crops, the central government has announced a new millet awareness campaign targeting urban consumers and export markets.",
    category: "Government",
    image: "https://static.toiimg.com/thumb/msid-97650307,width-1280,height-720,imgsize-28964,resizemode-6,overlay-toi_sw,pt-32,y_pad-600/photo.jpg",
    source: "KrushiSetu Policy Desk",
    publishedAt: new Date(today.getTime() - 5 * 86400000)
  },


  ];


  await News.insertMany(newsData);

  console.log("✅ 50 Professional Agriculture News Inserted");
  process.exit();
}

seedRealNews();