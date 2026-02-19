const MarketPrice = require("../models/marketPriceModel");

exports.getMarketPrices = async (req, res) => {
  try {
    const { commodity, market } = req.query;

    let filter = {};

    if (commodity) {
      filter.commodity = { $regex: commodity, $options: "i" };
    }

    if (market) {
      filter.market = { $regex: market, $options: "i" };
    }

    const prices = await MarketPrice.find(filter).sort({ date: -1 });

    // Get unique markets for dropdown
    const markets = await MarketPrice.distinct("market");

    res.render("marketPrices/index", {
      prices,
      markets,
      selectedCommodity: commodity || "",
      selectedMarket: market || ""
    });

  } catch (error) {
    console.error(error);
    res.render("marketPrices/index", {
      prices: [],
      markets: [],
      selectedCommodity: "",
      selectedMarket: ""
    });
  }
};