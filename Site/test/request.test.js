import { test } from "node:test";
import assert from "node:assert/strict";
import { FIELD_VALIDATORS as v, STEP_FIELDS } from "../src/lib/requestValidators.js";
import { EMPTY_FORM, clampStep, initialDraft, sanitizeDraft } from "../src/lib/requestDraft.js";

const full = {
  ...EMPTY_FORM,
  name: "Jane",
  phone: "(305) 555 0123",
  categorySlug: "cleaning",
  address: "123 SW 8th St",
  neighborhood: "Brickell",
  timing: "specific-date",
  date: "2027-01-15",
};

test("validators accept a complete form", () => {
  for (const field of Object.values(STEP_FIELDS).flat()) assert.equal(v[field](full), null, field);
});

test("name and phone", () => {
  assert.equal(v.name({ name: "   " }), "Enter your name.");
  assert.match(v.phone({ phone: "305 555" }), /10 digits/);
  assert.equal(v.phone({ phone: "+1 (305) 555-0123" }), null);
});

test("category, address and neighborhood", () => {
  assert.match(v.categorySlug({ categorySlug: "nope" }), /Pick the category/);
  assert.match(v.categorySlug({ categorySlug: "plumbing" }), /isn't available/);
  assert.match(v.address({ address: " ab " }), /street address/);
  assert.match(v.neighborhood({ neighborhood: "" }), /neighborhood/);
});

test("timing and date", () => {
  assert.match(v.timing({ timing: "" }), /Choose when/);
  assert.match(v.date({ timing: "specific-date", date: "" }), /Pick the date/);
  assert.match(v.date({ timing: "specific-date", date: "2026-02-31" }), /Pick the date/);
  assert.equal(v.date({ timing: "flexible", date: "" }), null);
});

test("step clamping", () => {
  assert.equal(clampStep("6", EMPTY_FORM), 1);
  assert.equal(clampStep("6", full), 6);
  assert.equal(clampStep("6", { ...full, address: "" }), 4);
  assert.equal(clampStep("3", { ...full, address: "" }), 3);
  assert.equal(clampStep("6", { ...full, date: "" }), 5);
  for (const raw of [null, "", "0", "7", "2.5", "-1", "abc", "1e0"]) assert.equal(clampStep(raw, full), 1, String(raw));
});

test("draft sanitising", () => {
  assert.deepEqual(sanitizeDraft(null), {});
  assert.deepEqual(sanitizeDraft("text"), {});
  assert.deepEqual(
    sanitizeDraft({
      name: 5,
      phone: "305",
      categorySlug: "nope",
      serviceSlugs: ["floor-cleaning", "nope", 3],
      neighborhood: "Atlantis",
      timing: "yesterday",
      date: "2026-02-31",
      photos: ["a.jpg", {}, "b.jpg"],
      extra: true,
    }),
    { phone: "305", serviceSlugs: ["floor-cleaning"], photos: ["a.jpg", "b.jpg"] }
  );
});

const start = (query, sources) => initialDraft({ params: new URLSearchParams(query), ...sources }).form;

test("edit=1 prefers saved records over the draft", () => {
  const sources = {
    draft: { name: "Old", jobDescription: "old" },
    contact: { name: "Jane", phone: "305" },
    request: { jobDescription: "saved" },
  };
  assert.equal(start("edit=1", sources).name, "Jane");
  assert.equal(start("edit=1", sources).jobDescription, "saved");
  assert.equal(start("", sources).name, "Old");
  assert.equal(start("edit=1", { draft: sources.draft, contact: null, request: null }).name, "Old");
});

test("q and category from the URL", () => {
  const sources = { draft: { jobDescription: "old" } };
  assert.equal(start("q=deep+clean", sources).jobDescription, "deep clean");
  assert.equal(start("q=++", sources).jobDescription, "old");
  assert.equal(start("category=cleaning", sources).categorySlug, "cleaning");
  assert.equal(start("category=plumbing", sources).categorySlug, "");
});
