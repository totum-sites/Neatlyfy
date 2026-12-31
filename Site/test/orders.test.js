import { test } from "node:test";
import assert from "node:assert/strict";
import { upcomingOrders } from "../src/lib/orders.js";

test("keeps open orders from today on, soonest first", () => {
  const orders = [
    { id: "later", status: "scheduled", date: "2026-12-09" },
    { id: "past", status: "scheduled", date: "2026-11-30" },
    { id: "done", status: "completed", date: "2026-12-05" },
    { id: "cancelled", status: "cancelled", date: "2026-12-05" },
    { id: "today", status: "in_progress", date: "2026-12-01" },
    { id: "broken", status: "scheduled", date: "2026-02-31" },
    { id: "soon", status: "scheduled", date: "2026-12-02" },
  ];
  assert.deepEqual(
    upcomingOrders(orders, "2026-12-01").map((o) => o.id),
    ["today", "soon", "later"]
  );
  assert.equal(orders[0].id, "later", "input order is left alone");
});
