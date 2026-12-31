import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const fixture = fileURLToPath(new URL("./fixtures/dates.js", import.meta.url));

// The day the instant 2026-12-02T04:30Z falls on in each zone.
const zones = {
  "America/New_York": "2026-12-01",
  "America/Los_Angeles": "2026-12-01",
  UTC: "2026-12-02",
  "Asia/Tokyo": "2026-12-02",
};

for (const [TZ, instantDay] of Object.entries(zones)) {
  test(`dates in ${TZ}`, () => {
    const output = execFileSync(process.execPath, [fixture], { env: { ...process.env, TZ } });
    assert.deepEqual(JSON.parse(output), {
      formatted: "Dec 1, 2026",
      firstOfYear: "Jan 1, 2027",
      roundTrip: "2026-12-01",
      localMidnight: 0,
      fallbacks: ["Not set", "Not set", "Not set"],
      valid: [true, false, false, false],
      timestamp: Date.UTC(2026, 11, 1, 15, 30),
      dateObject: 0,
      lateEvening: "2026-12-01",
      instant: instantDay,
      upcomingToday: 1,
    });
  });
}
