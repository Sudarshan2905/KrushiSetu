const express = require("express");
const router = express.Router();

const marketPriceController = require("../controllers/marketPriceController");

// IMPORTANT: Make sure function name matches controller
router.get("/", marketPriceController.getMarketPrices);

module.exports = router;