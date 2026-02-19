const SideBusiness = require("../models/SideBusiness");

exports.getAllBusinesses = async (req, res) => {
  try {
    const category = req.query.category;
    const keyword = req.query.search;

    let filter = {};

    // Category filter
    if (category && category !== "All") {
      filter.category = category;
    }

    // Text search (case-insensitive)
    if (keyword) {
      filter.title = { 
        $regex: keyword, 
        $options: "i" 
      };
    }

    const businesses = await SideBusiness.find(filter).sort({ createdAt: -1 });

    res.render("sideBusiness/index", {
      businesses,
      selectedCategory: category || "All",
      searchQuery: keyword || ""
    });

  } catch (error) {
    res.status(500).send("Server Error");
  }
};

exports.getSingleBusiness = async (req, res) => {
  try {
    const business = await SideBusiness.findById(req.params.id);

    if (!business) {
      return res.status(404).send("Business not found");
    }

    res.render("sideBusiness/show", { business });
  } catch (error) {
    res.status(500).send("Server Error");
  }
};