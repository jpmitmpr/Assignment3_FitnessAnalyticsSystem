require('dotenv').config();
const { healthMetricsCounter } = require('./healthReader');
const { workoutCalculator } = require('./workoutReader');

async function processFiles() {
  const user = process.env.USER_NAME || 'User';
  const weeklyGoal = Number(process.env.WEEKLY_GOAL || 0);

  console.log(`Processing data for: ${user}`);
  try {
    console.log('📁 Reading workout data...');
    const workout = await workoutCalculator('./data/workouts.csv');

    console.log('📁 Reading health data...');
    const healthCount = await healthMetricsCounter('./data/health.json');

    console.log('\n// === SUMMARY ===');
    console.log(`// Workouts found: ${workout.totalWorkouts}`);
    console.log(`// Total workout minutes: ${workout.totalMinutes}`);
    console.log(`// Health entries found: ${healthCount}`);
    console.log(`// Weekly goal: ${weeklyGoal} minutes`);

    if (workout.totalMinutes >= weeklyGoal) {
      console.log(`// 🎉 Congratulations ${user}! You have exceeded your weekly goal!`);
    } else {
      console.log(`// Keep going ${user}! You need ${weeklyGoal - workout.totalMinutes} more minutes.`);
    }
  } catch (err) {
    console.error('Error processing files:', err.message);
  }
}

if (require.main === module) processFiles();

module.exports = { processFiles };
