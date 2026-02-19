const express = require("express");
const router = express.Router();

const weatherController = require("../controllers/weatherController");
const marketPriceController = require("../controllers/marketPriceController");
const newsController = require("../controllers/newsController");

// Main insights dashboard
router.get("/", (req, res) => {
  res.render("insights/index");
});

// Weather page
router.get("/weather", weatherController.getWeather);

// Market prices page
router.get("/market-prices", marketPriceController.getMarketPrices);

// News page
router.get("/news", newsController.getAllNews);

module.exports = router;