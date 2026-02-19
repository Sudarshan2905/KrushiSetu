const News = require("../models/newsModel");

// Show all news
exports.getAllNews = async (req, res) => {
  try {
    const category = req.query.category;

    let filter = {};
    if (category && category !== "All") {
      filter.category = category;
    }

    const news = await News.find(filter).sort({ publishedAt: -1 });

    res.render("news/index", { news, selectedCategory: category || "All" });

  } catch (error) {
    console.error(error);
    res.render("news/index", { news: [], selectedCategory: "All" });
  }
};

// Show single news
exports.getSingleNews = async (req, res) => {
  try {
    const article = await News.findById(req.params.id);
    res.render("news/show", { article });
  } catch (error) {
    res.redirect("/news");
  }
};