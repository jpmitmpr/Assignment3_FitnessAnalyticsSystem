// healthReader.js
const fs = require("fs").promises;
const path = require("path");

async function healthMetricsCounter(filePath) {
  try {
    const resolved = path.resolve(filePath);
    const data = await fs.readFile(resolved, "utf8");
    const healthData = JSON.parse(data);

    // Count how many entries are in the file
    const totalEntries = Array.isArray(healthData) ? healthData.length : 0;

    console.log("Health entries:", totalEntries);
    return totalEntries; // ✅ Make sure this line exists
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("Health file not found:", filePath);
      return undefined;
    }
    console.error("Error reading health file:", err.message);
    throw err;
  }
}

module.exports = { healthMetricsCounter };
