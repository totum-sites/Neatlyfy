// Questions of the "Details" step of /request. Each one shows up only when a
// picked service needs it, and every answer is optional. `id` is stored in the
// saved request, so renaming one drops old answers. `short` is the label in summaries.
const HOME = ["residential-cleaning", "floor-cleaning", "short-term-rental"];
const HAUL = ["garage-cleaning", "basement-cleaning", "attic-cleaning", "junk-removal"];
const OUTSIDE = ["window-cleaning", "gutter-cleaning", "solar-panel-cleaning", "pressure-washing"];
const BUSINESS = ["commercial-cleaning", "management"];

export const jobQuestions = [
  {
    id: "waterStatus",
    label: "Is water still coming in?",
    short: "Water still coming in",
    services: ["water-damage-cleanup"],
    options: ["Yes", "No, it stopped", "Not sure"],
  },
  {
    id: "cleaningType",
    label: "What kind of cleaning?",
    short: "Type",
    services: ["residential-cleaning"],
    options: ["Standard", "Deep clean", "Move-in or move-out", "After renovation"],
  },
  { id: "bedrooms", label: "Bedrooms", services: HOME, options: ["Studio", "1", "2", "3", "4", "5+"] },
  { id: "bathrooms", label: "Bathrooms", services: HOME, options: ["1", "2", "3", "4+"] },
  {
    id: "spaceSize",
    label: "How big is the space?",
    short: "Size",
    services: BUSINESS,
    options: ["Under 1,000 sq ft", "1,000 to 3,000 sq ft", "3,000 to 10,000 sq ft", "Over 10,000 sq ft"],
  },
  {
    id: "stories",
    label: "How many stories?",
    short: "Height",
    services: OUTSIDE,
    options: ["1 story", "2 stories", "3 or more"],
  },
  {
    id: "volume",
    label: "How much is there to clear?",
    short: "Amount",
    services: HAUL,
    options: ["A few items", "Half a truck", "A full truck", "Not sure"],
  },
  {
    id: "frequency",
    label: "How often?",
    short: "Frequency",
    services: [...HOME, ...BUSINESS, "window-cleaning"],
    options: ["One time", "Weekly", "Every 2 weeks", "Monthly"],
  },
  {
    id: "pets",
    label: "Any pets at home?",
    short: "Pets",
    services: ["residential-cleaning", "floor-cleaning"],
    options: ["No pets", "Dog", "Cat", "Dog and cat", "Other"],
  },
  {
    id: "extras",
    label: "Add extras",
    short: "Extras",
    services: ["residential-cleaning", "short-term-rental"],
    options: ["Inside the fridge", "Inside the oven", "Inside cabinets", "Interior windows", "Laundry", "Bring supplies"],
    multiple: true,
  },
];

export function questionsFor(serviceSlugs) {
  return jobQuestions.filter((q) => q.services.some((slug) => serviceSlugs.includes(slug)));
}

// [{ label, value }] of the answered questions that still apply. Answers to a
// service that was removed stay in the draft but never reach the request.
export function answeredQuestions(serviceSlugs, details = {}) {
  return questionsFor(serviceSlugs)
    .map(({ id, label, short = label, multiple }) => ({ label: short, value: multiple ? details[id]?.join(", ") : details[id] }))
    .filter(({ value }) => value);
}
