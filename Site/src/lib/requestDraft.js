import { areaByZip, isZip } from "../data/areas.js";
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
  neighborhood: "",
  address: "",
  accessNotes: "",
  timing: "",
  date: "",
  proSlugs: [],
  name: "",
  phone: "",
};

const TEXT_FIELDS = ["name", "phone", "jobDescription", "address", "accessNotes"];

const knownServices = (slugs) => cleaningServices.map((s) => s.slug).filter((slug) => slugs.includes(slug));
const knownPros = (slugs) =>
  slugs.filter((slug, i) => pros.some((p) => p.slug === slug) && slugs.indexOf(slug) === i).slice(0, market.quoteCap);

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
  if (market.neighborhoods.includes(raw.neighborhood)) clean.neighborhood = raw.neighborhood;
  if (TIMING_IDS.includes(raw.timing)) clean.timing = raw.timing;
  if (isDateOnly(raw.date)) clean.date = raw.date;
  if (Array.isArray(raw.proSlugs)) clean.proSlugs = knownPros(raw.proSlugs);
  if (Array.isArray(raw.photos)) {
    clean.photos = raw.photos.filter((p) => typeof p === "string").slice(0, MAX_PHOTOS);
  }
  return clean;
}

// Query params read once on arrival, then removed from the URL.
export const ARRIVAL_PARAMS = ["edit", "q", "service", "zip", "pro"];

// What the wizard starts with. Later sources win: old draft, saved request
// (?edit=1), then the link that brought the visitor (?service=a,b ?q= ?zip= ?pro=).
export function initialDraft({ params, draft, contact, request }) {
  let data = sanitizeDraft(draft);
  if (params.get("edit") === "1") {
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
  if (isZip(params.get("zip"))) Object.assign(form, zipPatch(params.get("zip")));
  const linkedPros = knownPros([params.get("pro")]);
  if (linkedPros.length) form.proSlugs = linkedPros;
  return { form, photos };
}

// A known ZIP also fills the neighborhood; an unknown one leaves the choice alone.
export function zipPatch(zip) {
  const area = areaByZip(zip);
  return area ? { zip, neighborhood: area.name } : { zip };
}

// The URL may only point as far as the first step that still has an invalid field.
export function clampStep(raw, form) {
  const steps = STEPS.map((_, i) => i + 1);
  const requested = steps.find((s) => String(s) === raw) ?? 1;
  const firstInvalid = steps.find((s) => failingFields(s, form).length > 0);
  return Math.min(requested, firstInvalid ?? steps.length);
}

// Pros who do at least one of the picked services: same neighborhood first, then
// the ones who cover more of the job, then rating. The sample pros have no
// calendar, so this never claims anyone is available.
export function matchPros({ serviceSlugs, neighborhood }) {
  const covered = (pro) => pro.services.filter((slug) => serviceSlugs.includes(slug)).length;
  return pros
    .filter((pro) => serviceSlugs.length === 0 || covered(pro) > 0)
    .sort(
      (a, b) =>
        (b.neighborhood === neighborhood) - (a.neighborhood === neighborhood) ||
        covered(b) - covered(a) ||
        b.rating - a.rating
    );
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
