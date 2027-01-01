import { isZip } from "../data/areas.js";
import { isDateOnly } from "./date.js";

// Strips everything but digits so "+1 (415) 000-0000" and "4150000000" count
// the same way when checking for a real phone number.
export const digitsOnly = (value) => value.replace(/\D/g, "");

// One validator per field: null, or the sentence shown to the user. They say
// what to do, not what went wrong.
export const FIELD_VALIDATORS = {
  serviceSlugs: (f) =>
    f.serviceSlugs.length > 0 || f.jobDescription.trim() ? null : "Pick at least one service, or describe the job.",
  zip: (f) => (isZip(f.zip) ? null : "Enter the 5-digit ZIP code of the job."),
  city: (f) => (f.city ? null : "Select the city so we can match a local pro."),
  timing: (f) => (f.timing ? null : "Choose when you need the job done."),
  date: (f) =>
    f.timing !== "specific-date" || isDateOnly(f.date) ? null : "Pick the date you have in mind.",
  name: (f) => (f.name.trim() ? null : "Enter your name."),
  phone: (f) =>
    digitsOnly(f.phone).length >= 10 ? null : "Enter a phone number with at least 10 digits.",
  agreeTerms: (f) => (f.agreeTerms ? null : "Please check this box to send your request."),
};

const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value.trim());

// /become-a-pro and /contact. Fields in the order they appear on the page.
export const PRO_VALIDATORS = {
  name: FIELD_VALIDATORS.name,
  area: (f) => (f.area ? null : "Select the city you work in."),
  years: (f) =>
    f.years === "" || (Number(f.years) >= 0 && Number(f.years) <= 60) ? null : "Enter a number from 0 to 60.",
  email: (f) => (!f.email.trim() || isEmail(f.email) ? null : "Enter a full email, like jane@example.com."),
  phone: FIELD_VALIDATORS.phone,
  agreeTerms: (f) => (f.agreeTerms ? null : "Please check this box to send your application."),
};

export const CONTACT_VALIDATORS = {
  name: FIELD_VALIDATORS.name,
  email: (f) => (isEmail(f.email) ? null : "Enter a full email, like jane@example.com."),
  message: (f) => (f.message.trim().length > 4 ? null : "Write a short message."),
};

// The order of the form. Contact comes last on purpose: people first see what
// they get, then say who they are. ?step= is the 1-based position in this list.
export const STEPS = [
  { key: "service", label: "Service", fields: ["serviceSlugs"] },
  { key: "details", label: "Job details", fields: [] },
  { key: "location", label: "Location", fields: ["zip", "city"] },
  { key: "timing", label: "Timing", fields: ["timing", "date"] },
  { key: "contact", label: "Contact", fields: ["name", "phone", "agreeTerms"] },
];

export const failingFields = (step, form) => STEPS[step - 1].fields.filter((field) => FIELD_VALIDATORS[field](form));
