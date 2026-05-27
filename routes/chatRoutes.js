const express =
require("express");

const router =
express.Router();

const {
  ensureAuthenticated
} = require("../middleware/authMiddleware");

const chatController =
require("../controllers/chatController");


// ==========================
// MAIN CHAT PAGE
// ==========================

router.get(

  "/",

  ensureAuthenticated,

  chatController.chatHome

);


// ==========================
// PRIVATE CHAT PAGE
// ==========================

router.get(

  "/:farmerId",

  ensureAuthenticated,

  chatController.privateChat

);


module.exports =
router;