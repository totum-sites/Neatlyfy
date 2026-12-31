import { get, set } from "./localStorage";
import { toLocalIsoDate } from "./date.js";

// Fase 5 — ERP visual demo data. There is no auth in this MVP, so every
// /pro/* page simulates a single logged-in pro: Sofia Reyes (src/data/pros.js,
// slug "sofia-reyes") — the canonical cleaning pro also referenced in
// spec/seed-data.json. Leads and orders below request only the services she
// actually lists (residential-cleaning, floor-cleaning, short-term-rental)
// and cities from src/data/market.js, so the demo reads as one
// coherent small business instead of random noise.
//
// Seeded once per browser (`neatlyfy:seeded` flag): after the first call the
// user's own creates/edits/deletes are never silently overwritten by a
// re-seed on a later page load. Raising SEED_VERSION replaces the sample data in
// every browser, edits included: "2" moved it from Miami to the Bay Area.

const SEED_VERSION = "2";

export const LEAD_STATUSES = ["new", "contacted", "won", "lost"];
export const ORDER_STATUSES = ["scheduled", "in_progress", "completed", "cancelled"];

export const STATUS_LABELS = {
  new: "New",
  contacted: "Contacted",
  won: "Won",
  lost: "Lost",
  scheduled: "Scheduled",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

function daysAgoIso(days) {
  return daysAgo(days).toISOString();
}

function daysAgoDateOnly(days) {
  return toLocalIsoDate(daysAgo(days));
}

const SEED_LEADS = [
  {
    id: "lead-1",
    customerName: "Jamie Ortiz",
    service: "residential-cleaning",
    city: "Palo Alto",
    message: "Looking for biweekly cleaning for a 2-bedroom apartment.",
    status: "new",
    receivedAt: daysAgoIso(1),
  },
  {
    id: "lead-2",
    customerName: "Robert Klein",
    service: "floor-cleaning",
    city: "Walnut Creek",
    message: "Hardwood floors need a deep clean before we list the house.",
    status: "new",
    receivedAt: daysAgoIso(2),
  },
  {
    id: "lead-3",
    customerName: "Wendy Suarez",
    service: "floor-cleaning",
    city: "San Jose",
    message: "Tile floors in a small office, once a month.",
    status: "contacted",
    receivedAt: daysAgoIso(5),
  },
  {
    id: "lead-4",
    customerName: "Marcus Lee",
    service: "short-term-rental",
    city: "Berkeley",
    message: "Need turnover cleaning between every guest for a 2-bed Airbnb.",
    status: "won",
    receivedAt: daysAgoIso(9),
  },
  {
    id: "lead-5",
    customerName: "Diane Cho",
    service: "residential-cleaning",
    city: "San Francisco",
    message: "One-time deep clean before a move-out inspection.",
    status: "lost",
    receivedAt: daysAgoIso(14),
  },
];

// Order 1001 is the "won" lead-4 converted into a real order, so the
// leads-to-orders pipeline in the UI (ProInbox "Create order") points at a
// coherent, already-existing record rather than a dangling reference.
const SEED_ORDERS = [
  {
    id: "OS-1001",
    customerName: "Marcus Lee",
    service: "short-term-rental",
    city: "Berkeley",
    date: daysAgoDateOnly(-3),
    price: 260,
    status: "scheduled",
    notes: "Turnover clean, converted from a won lead. Guest checks in same day.",
    createdAt: daysAgoIso(6),
  },
  {
    id: "OS-1002",
    customerName: "Priya Fontaine",
    service: "residential-cleaning",
    city: "San Jose",
    date: daysAgoDateOnly(2),
    price: 180,
    status: "completed",
    notes: "Standard biweekly clean, 3-bedroom house.",
    createdAt: daysAgoIso(10),
  },
  {
    id: "OS-1003",
    customerName: "Helena Brooks",
    service: "floor-cleaning",
    city: "Palo Alto",
    date: daysAgoDateOnly(0),
    price: 150,
    status: "in_progress",
    notes: "Hardwood refinish prep, ground floor only.",
    createdAt: daysAgoIso(3),
  },
];

export function ensureSeeded() {
  if (get("seeded") === SEED_VERSION) return;
  set("leads", SEED_LEADS);
  set("orders", SEED_ORDERS);
  set("seeded", SEED_VERSION);
}
