import { areaByZip, areas, isZip } from "../data/areas.js";
import { cleaningServices } from "../data/cleaningServices.js";
import { jobQuestions } from "../data/jobQuestions.js";
import { market } from "../data/market.js";
import { pros } from "../data/pros.js";
import { isDateOnly } from "./date.js";
import { STEPS, failingFields } from "./requestValidators.js";

const DRAFT_KEY = "neatlyfy:requestDraft";
export const TIMING_IDS = ["this-week", "this-month", "specific-date", "flexible"];
export const MAX_PHOTOS = 6;

export const EMPTY_FORM = {
  serviceSlugs: [],
  jobDescription: "",
  details: {},
  zip: "",
  city: "",
  address: "",
  accessNotes: "",
  timing: "",
  date: "",
  proSlug: "",
  name: "",
  phone: "",
  // Never restored from storage: each request needs its own yes.
  agreeTerms: false,
  agreeTexts: false,
};

const TEXT_FIELDS = ["name", "phone", "jobDescription", "address", "accessNotes"];

const knownServices = (slugs) => cleaningServices.map((s) => s.slug).filter((slug) => slugs.includes(slug));
const isPro = (slug) => pros.some((p) => p.slug === slug);

function sanitizeDetails(raw) {
  const clean = {};
  for (const { id, options, multiple } of jobQuestions) {
    if (multiple) {
      const picked = Array.isArray(raw[id]) ? options.filter((o) => raw[id].includes(o)) : [];
      if (picked.length) clean[id] = picked;
    } else if (options.includes(raw[id])) {
      clean[id] = raw[id];
    }
  }
  return clean;
}

// Stored data can be stale or hand-edited. Keep only the values the form can
// hold, and drop the rest.
export function sanitizeDraft(raw) {
  const clean = {};
  if (!raw || typeof raw !== "object") return clean;
  for (const field of TEXT_FIELDS) {
    if (typeof raw[field] === "string") clean[field] = raw[field];
  }
  if (Array.isArray(raw.serviceSlugs)) clean.serviceSlugs = knownServices(raw.serviceSlugs);
  if (raw.details && typeof raw.details === "object") clean.details = sanitizeDetails(raw.details);
  if (isZip(raw.zip)) clean.zip = raw.zip;
  if (market.cities.includes(raw.city)) clean.city = raw.city;
  if (TIMING_IDS.includes(raw.timing)) clean.timing = raw.timing;
  if (isDateOnly(raw.date)) clean.date = raw.date;
  if (isPro(raw.proSlug)) clean.proSlug = raw.proSlug;
  if (Array.isArray(raw.photos)) {
    clean.photos = raw.photos.filter((p) => typeof p === "string").slice(0, MAX_PHOTOS);
  }
  return clean;
}

// Query params read once on arrival, then removed from the URL.
export const ARRIVAL_PARAMS = ["edit", "q", "service", "city", "zip", "pro"];

// What the wizard starts with. Later sources win: old draft, saved request
// (?edit=1, or `sent` when the confirmation is reloaded), then the link that
// brought the visitor (?service=a,b ?q= ?city= ?zip= ?pro=).
export function initialDraft({ params, draft, contact, request, sent = false }) {
  let data = sanitizeDraft(draft);
  if (sent || params.get("edit") === "1") {
    const saved = sanitizeDraft(request);
    // A full saved request replaces the draft; contact alone only tops it up.
    data = { ...(request ? {} : data), ...saved, ...sanitizeDraft(contact) };
  }
  const { photos = [], ...fields } = data;
  const form = { ...EMPTY_FORM, ...fields };

  const services = knownServices((params.get("service") ?? "").split(","));
  if (services.length) form.serviceSlugs = services;
  const query = params.get("q")?.trim();
  if (query) form.jobDescription = query;
  // From a city page. A ZIP already typed stays only if it belongs to that city.
  const area = areas.find(({ slug }) => slug === params.get("city"));
  if (area) Object.assign(form, { city: area.name, zip: area.zips.includes(form.zip) ? form.zip : "" });
  if (isZip(params.get("zip"))) Object.assign(form, zipPatch(params.get("zip")));
  // From a profile page. A preference only: our team makes the match.
  if (isPro(params.get("pro"))) form.proSlug = params.get("pro");
  return { form, photos };
}

// A known ZIP also fills the city; an unknown one leaves the choice alone.
export function zipPatch(zip) {
  const area = areaByZip(zip);
  return area ? { zip, city: area.name } : { zip };
}

// The city a known ZIP belongs to, when it is not the one picked. Only a warning:
// the ZIP lists are not official (see data/areas.js).
export function otherCityOfZip({ zip, city }) {
  const area = areaByZip(zip);
  return area && city && area.name !== city ? area.name : null;
}

// The URL may only point as far as the first step that still has an invalid field.
export function clampStep(raw, form) {
  const steps = STEPS.map((_, i) => i + 1);
  const requested = steps.find((s) => String(s) === raw) ?? 1;
  const firstInvalid = steps.find((s) => failingFields(s, form).length > 0);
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
