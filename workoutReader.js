const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

function workoutCalculator(filePath) {
  const resolved = path.resolve(filePath);
  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(resolved)
      .pipe(csv())
      .on('data', row => rows.push(row))
      .on('end', () => {
        let totalMinutes = 0;
        for (let i = 0; i < rows.length; i++) {
          const val = Number(String(rows[i].minutes).trim());
          if (!isNaN(val)) totalMinutes += val;
        }
        console.log(`// Total workouts: ${rows.length}`);
        console.log(`// Total minutes: ${totalMinutes}`);
        resolve({ totalWorkouts: rows.length, totalMinutes });
      })
      .on('error', err => reject(new Error('Error reading CSV file: ' + err.message)));
  });
}

module.exports = { workoutCalculator };
