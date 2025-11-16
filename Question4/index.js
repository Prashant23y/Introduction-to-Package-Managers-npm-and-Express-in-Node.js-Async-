const express = require("express");
const getFileInfo = require("./fileinfo");
const parseURL = require("./urlparser");

const app = express();
const PORT = 3000;

// Test route
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

// File info route
app.get("/fileinfo", (req, res) => {
  const filepath = req.query.filepath;
  const info = getFileInfo(filepath);
  res.json(info);
});

// URL parsing route
app.get("/parseurl", (req, res) => {
  const fullUrl = req.query.url;
  const info = parseURL(fullUrl);
  res.json(info);
});

// Fallback route
app.use((req, res) => {
  res.status(404).send("Route not found.");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
