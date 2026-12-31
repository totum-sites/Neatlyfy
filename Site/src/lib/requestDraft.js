import { categories } from "../data/categories.js";
import { cleaningServices } from "../data/cleaningServices.js";
import { market } from "../data/market.js";
import { isDateOnly } from "./date.js";
import { FIELD_VALIDATORS, STEP_FIELDS } from "./requestValidators.js";

const DRAFT_KEY = "neatlyfy:requestDraft";
export const TIMING_IDS = ["this-week", "this-month", "specific-date", "flexible"];
export const MAX_PHOTOS = 6;

export const EMPTY_FORM = {
  name: "",
  phone: "",
  categorySlug: "",
  serviceSlugs: [],
  jobDescription: "",
  address: "",
  neighborhood: "",
  accessNotes: "",
  timing: "",
  date: "",
  notes: "",
};

const TEXT_FIELDS = ["name", "phone", "jobDescription", "address", "accessNotes", "notes"];

const isActiveCategory = (slug) => categories.some((c) => c.slug === slug && c.status === "active");

// Stored data can be stale or hand-edited. Keep only the values the form can
// hold, and drop the rest.
export function sanitizeDraft(raw) {
  const clean = {};
  if (!raw || typeof raw !== "object") return clean;
  for (const field of TEXT_FIELDS) {
    if (typeof raw[field] === "string") clean[field] = raw[field];
  }
  if (isActiveCategory(raw.categorySlug)) clean.categorySlug = raw.categorySlug;
  if (Array.isArray(raw.serviceSlugs)) {
    clean.serviceSlugs = cleaningServices.map((s) => s.slug).filter((slug) => raw.serviceSlugs.includes(slug));
  }
  if (market.neighborhoods.includes(raw.neighborhood)) clean.neighborhood = raw.neighborhood;
  if (TIMING_IDS.includes(raw.timing)) clean.timing = raw.timing;
  if (isDateOnly(raw.date)) clean.date = raw.date;
  if (Array.isArray(raw.photos)) {
    clean.photos = raw.photos.filter((p) => typeof p === "string").slice(0, MAX_PHOTOS);
  }
  return clean;
}

// What the wizard starts with. Later sources win: old draft, saved request
// (?edit=1), ?category=, ?q=.
export function initialDraft({ params, draft, contact, request }) {
  let data = sanitizeDraft(draft);
  if (params.get("edit") === "1") {
    const saved = sanitizeDraft(request);
    // A full saved request replaces the draft; contact alone only tops it up.
    data = { ...(request ? {} : data), ...saved, ...sanitizeDraft(contact) };
  }
  const { photos = [], ...fields } = data;
  const form = { ...EMPTY_FORM, ...fields };
  if (isActiveCategory(params.get("category"))) form.categorySlug = params.get("category");
  const query = params.get("q")?.trim();
  if (query) form.jobDescription = query;
  return { form, photos };
}

// The URL may only point as far as the first step that still has an invalid field.
export function clampStep(raw, form) {
  const steps = Object.keys(STEP_FIELDS).map(Number);
  const requested = steps.find((s) => String(s) === raw) ?? 1;
  const firstInvalid = steps.find((s) => STEP_FIELDS[s].some((field) => FIELD_VALIDATORS[field](form)));
  return Math.min(requested, firstInvalid ?? steps.length);
}

// sessionStorage can throw (blocked storage, quota), and the wizard works without it.
export function readDraft() {
  try {
    return JSON.parse(window.sessionStorage.getItem(DRAFT_KEY));
  } catch {
    return null;
  }
}

export function writeDraft(data) {
  try {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Nothing to do: the answers stay in memory.
  }
}

export function clearDraft() {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Same as above.
  }
}
