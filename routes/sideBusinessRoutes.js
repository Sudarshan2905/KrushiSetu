const express = require("express");
const router = express.Router();
const sideBusinessController = require("../controllers/sideBusinessController");

router.get("/", sideBusinessController.getAllBusinesses);
router.get("/:id", sideBusinessController.getSingleBusiness);

module.exports = router;