// tests/healthReader.test.js
const { healthMetricsCounter } = require("../healthReader");

describe("healthReader", () => {
test("reads health.json and counts entries", async () => {
const count = await healthMetricsCounter('./data/health-metrics.json');
    expect(count).toBeGreaterThan(0);
  });
});
