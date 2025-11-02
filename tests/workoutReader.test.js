const { workoutCalculator } = require('../workoutReader');

describe('workoutReader', () => {
  test('reads workouts.csv and calculates totals', async () => {
    const result = await workoutCalculator('./data/workouts.csv');
    expect(result.totalWorkouts).toBeGreaterThan(0);
    expect(result.totalMinutes).toBeGreaterThan(0);
  });
});