import { isZip } from "../data/areas.js";
import { isDateOnly } from "./date.js";

// Strips everything but digits so "+1 (305) 000-0000" and "3050000000" count
// the same way when checking for a real phone number.
export const digitsOnly = (value) => value.replace(/\D/g, "");

// One validator per field: null, or the sentence shown to the user. They say
// what to do, not what went wrong.
export const FIELD_VALIDATORS = {
  serviceSlugs: (f) =>
    f.serviceSlugs.length > 0 || f.jobDescription.trim() ? null : "Pick at least one service, or describe the job.",
  zip: (f) => (isZip(f.zip) ? null : "Enter the 5-digit ZIP code of the job."),
  neighborhood: (f) => (f.neighborhood ? null : "Select the neighborhood so we can match local pros."),
  timing: (f) => (f.timing ? null : "Choose when you need the job done."),
  date: (f) =>
    f.timing !== "specific-date" || isDateOnly(f.date) ? null : "Pick the date you have in mind.",
  name: (f) => (f.name.trim() ? null : "Enter your name."),
  phone: (f) =>
    digitsOnly(f.phone).length >= 10 ? null : "Enter a phone number with at least 10 digits.",
};

// The order of the form. Contact comes last on purpose: people first see what
// they get, then say who they are. ?step= is the 1-based position in this list.
export const STEPS = [
  { key: "service", label: "Service", fields: ["serviceSlugs"] },
  { key: "details", label: "Job details", fields: [] },
  { key: "location", label: "Location", fields: ["zip", "neighborhood"] },
  { key: "timing", label: "Timing", fields: ["timing", "date"] },
  { key: "pros", label: "Pros", fields: [] },
  { key: "contact", label: "Contact", fields: ["name", "phone"] },
];

export const failingFields = (step, form) => STEPS[step - 1].fields.filter((field) => FIELD_VALIDATORS[field](form));
