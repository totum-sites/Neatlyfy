import { categories } from "../data/categories.js";
import { isDateOnly } from "./date.js";

// Strips everything but digits so "+1 (305) 000-0000" and "3050000000" count
// the same way when checking for a real phone number.
export const digitsOnly = (value) => value.replace(/\D/g, "");

// One validator per field, each returning either null or the sentence shown to
// the user. Previously the wizard only computed a boolean per step and used it
// to disable "Continue", which left anyone with a half-typed phone number
// staring at a dead button with nothing explaining why: no message, no
// aria-invalid, no border change. These messages say what to do, not what went
// wrong.
export const FIELD_VALIDATORS = {
  name: (f) => (f.name.trim() ? null : "Enter your name."),
  phone: (f) =>
    digitsOnly(f.phone).length >= 10 ? null : "Enter a phone number with at least 10 digits.",
  categorySlug: (f) => {
    const category = categories.find((c) => c.slug === f.categorySlug);
    if (!category) return "Pick the category that matches your job.";
    // Second line of defence. The tiles for these are disabled, but a
    // hand-typed ?category= must not open a request we cannot fulfil.
    if (category.status !== "active") return `${category.name} isn't available in Miami yet.`;
    return null;
  },
  address: (f) => (f.address.trim().length > 2 ? null : "Enter the street address for the job."),
  neighborhood: (f) => (f.neighborhood ? null : "Select the neighborhood so we can match local pros."),
  timing: (f) => (f.timing ? null : "Choose when you need the job done."),
  date: (f) =>
    f.timing !== "specific-date" || isDateOnly(f.date) ? null : "Pick the date you have in mind.",
};

export const STEP_FIELDS = {
  1: ["name", "phone"],
  2: ["categorySlug"],
  3: [], // servico e descricao sao opcionais: nao travam o avanco
  4: ["address", "neighborhood"],
  5: ["timing", "date"],
  6: [],
};
