const express = require("express");
const os = require("os");
const dns = require("dns");
const readFileData = require("./read");

const app = express();
const PORT = 3000;

// Test Route
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

// Read File Route
app.get("/readfile", (req, res) => {
  readFileData((data) => {
    res.send(data);
  });
});

// System Details Route
app.get("/systemdetails", (req, res) => {
  const platform = os.platform();
  const totalMemory = (os.totalmem() / 1024 ** 3).toFixed(2) + " GB";
  const freeMemory = (os.freemem() / 1024 ** 3).toFixed(2) + " GB";
  const cpuModel = os.cpus()[0].model;
  const cpuCores = os.cpus().length;

  res.json({
    platform,
    totalMemory,
    freeMemory,
    cpuModel,
    cpuCores,
  });
});

// Get IP Route
app.get("/getip", (req, res) => {
  const hostname = "masaischool.com";
  dns.lookup(hostname, (err, address, family) => {
    if (err) {
      res.json({ error: err.message });
    } else {
      res.json({
        hostname,
        ipAddress: address,
        family,
      });
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
