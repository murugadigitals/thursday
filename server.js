const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/", (req, res) => {
  res.send("<h1>Welcome to Node Js - Idupulapati Sasi Rekha</h1>");
});

app.get("/isr", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "test.html"));
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running successfully");
});
