const express = require("express");
const path = require("path");
const nunjucks = require("nunjucks");

const app = express();

// static files
app.use(express.static(path.join(__dirname, "public")));

// nunjucks setup
nunjucks.configure("views", {
  autoescape: true,
  express: app
});

// routes
app.get("/", (req, res) => {
  res.render("home.njk", { title: "Home | Meeting Point" });
});

app.get("/about", (req, res) => {
  res.render("about.njk", { title: "About | Meeting Point" });
});

app.get("/contact", (req, res) => {
  res.render("contact.njk", { title: "Contact | Meeting Point" });
});

// server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
