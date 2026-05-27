const express = require("express");
const path = require("path");

const app = express();


// ======================
// VIEW ENGINE
// ======================

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));


// ======================
// STATIC FILES
// ======================

app.use(express.static(path.join(__dirname, "public")));


// ======================
// TEST CHAT ROUTE
// ======================

app.get("/chat", (req, res) => {

  res.render("chat");

});


// ======================
// HOME ROUTE
// ======================

app.get("/", (req, res) => {

  res.send("Home Page Working");

});


// ======================
// SERVER
// ======================

app.listen(3000, () => {

  console.log("Server Running");

});