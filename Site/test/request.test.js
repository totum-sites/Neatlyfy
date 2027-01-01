import { test } from "node:test";
import assert from "node:assert/strict";
import { CONTACT_VALIDATORS, FIELD_VALIDATORS as v, PRO_VALIDATORS, STEPS, failingFields } from "../src/lib/requestValidators.js";
import { EMPTY_FORM, clampStep, initialDraft, otherCityOfZip, sanitizeDraft } from "../src/lib/requestDraft.js";
import { answeredQuestions, jobQuestions, questionsFor } from "../src/data/jobQuestions.js";
import { cleaningServices, serviceGroups } from "../src/data/cleaningServices.js";
import { areas, areaByZip, isZipToCheck, placeLabel } from "../src/data/areas.js";
import { market } from "../src/data/market.js";
import { searchTarget } from "../src/lib/search.js";

const full = {
  ...EMPTY_FORM,
  serviceSlugs: ["residential-cleaning"],
  zip: "94110",
  city: "San Francisco",
  timing: "specific-date",
  date: "2027-01-15",
  name: "Jane",
  phone: "(415) 555 0123",
  agreeTerms: true,
};
const stepOf = (key) => STEPS.findIndex((s) => s.key === key) + 1;
const LAST = STEPS.length;

test("a complete form passes every step", () => {
  STEPS.forEach((s, i) => assert.deepEqual(failingFields(i + 1, full), [], s.key));
});

test("contact is the last thing asked", () => {
  assert.equal(stepOf("contact"), LAST);
  assert.equal(clampStep(String(LAST), { ...full, name: "", phone: "" }), LAST);
});

test("the customer is never asked to pick a pro", () => {
  assert.equal(stepOf("pros"), 0);
  assert.equal(sanitizeDraft({ proSlug: "nobody" }).proSlug, undefined);
});

test("name and phone", () => {
  assert.equal(v.name({ name: "   " }), "Enter your name.");
  assert.match(v.phone({ phone: "305 555" }), /10 digits/);
  assert.equal(v.phone({ phone: "+1 (415) 555-0123" }), null);
});

test("a service or a description is enough to start", () => {
  assert.match(v.serviceSlugs(EMPTY_FORM), /Pick at least one/);
  assert.match(v.serviceSlugs({ ...EMPTY_FORM, jobDescription: "  " }), /Pick at least one/);
  assert.equal(v.serviceSlugs({ ...EMPTY_FORM, jobDescription: "deep clean" }), null);
  assert.equal(v.serviceSlugs({ ...EMPTY_FORM, serviceSlugs: ["floor-cleaning"] }), null);
});

test("ZIP and city", () => {
  for (const zip of ["", "331", "3313a", "331311"]) assert.match(v.zip({ zip }), /5-digit/, zip);
  assert.equal(v.zip({ zip: "94110" }), null);
  assert.match(v.city({ city: "" }), /city/);
});

test("a ZIP from another city only warns", () => {
  assert.equal(otherCityOfZip({ zip: "94110", city: "Oakland" }), "San Francisco");
  for (const form of [
    { zip: "94110", city: "San Francisco" },
    { zip: "94110", city: "" },
    { zip: "33131", city: "Oakland" },
    { zip: "941", city: "Oakland" },
  ]) {
    assert.equal(otherCityOfZip(form), null, JSON.stringify(form));
  }
  assert.deepEqual(failingFields(stepOf("location"), { ...full, city: "Oakland" }), []);
});

test("the terms box is required and never restored", () => {
  assert.deepEqual(failingFields(LAST, { ...full, agreeTerms: false }), ["agreeTerms"]);
  assert.equal(sanitizeDraft({ agreeTerms: true, agreeTexts: true }).agreeTerms, undefined);
});

test("a reloaded confirmation gets the saved request back", () => {
  const { form, photos } = initialDraft({
    params: new URLSearchParams("step=5"),
    draft: null,
    contact: { name: full.name, phone: full.phone },
    request: { ...full, photos: ["a.jpg"] },
    sent: true,
  });
  assert.deepEqual(form, { ...full, agreeTerms: false });
  assert.deepEqual(photos, ["a.jpg"]);
});

test("pro application and contact forms", () => {
  const pro = { name: "Jane", area: "Oakland", years: "", email: "", phone: "4155550123", agreeTerms: true };
  const failing = (validators, form) => Object.keys(validators).filter((name) => validators[name](form));
  assert.deepEqual(failing(PRO_VALIDATORS, pro), []);
  assert.deepEqual(failing(PRO_VALIDATORS, { ...pro, phone: "123" }), ["phone"]);
  assert.deepEqual(failing(PRO_VALIDATORS, { ...pro, email: "jane@", years: "99" }), ["years", "email"]);
  const contact = { name: "", email: "", message: "" };
  assert.deepEqual(failing(CONTACT_VALIDATORS, contact), ["name", "email", "message"]);
  assert.deepEqual(failing(CONTACT_VALIDATORS, { name: "J", email: "j@x.co", message: "Hello" }), []);
});

test("timing and date", () => {
  assert.match(v.timing({ timing: "" }), /Choose when/);
  assert.match(v.date({ timing: "specific-date", date: "" }), /Pick the date/);
  assert.match(v.date({ timing: "specific-date", date: "2026-02-31" }), /Pick the date/);
  assert.equal(v.date({ timing: "flexible", date: "" }), null);
});

test("step clamping", () => {
  const last = String(LAST);
  assert.equal(clampStep(last, EMPTY_FORM), 1);
  assert.equal(clampStep(last, full), LAST);
  assert.equal(clampStep(last, { ...full, zip: "" }), stepOf("location"));
  assert.equal(clampStep("2", { ...full, zip: "" }), 2);
  assert.equal(clampStep(last, { ...full, date: "" }), stepOf("timing"));
  for (const raw of [null, "", "0", String(LAST + 1), "2.5", "-1", "abc", "1e0"]) {
    assert.equal(clampStep(raw, full), 1, String(raw));
  }
});

test("draft sanitising", () => {
  assert.deepEqual(sanitizeDraft(null), {});
  assert.deepEqual(sanitizeDraft("text"), {});
  assert.deepEqual(
    sanitizeDraft({
      name: 5,
      phone: "305",
      serviceSlugs: ["floor-cleaning", "nope", 3],
      details: { bedrooms: "2", bathrooms: "99", extras: ["Laundry", "Gold plating"], pets: ["Dog"], nope: "x" },
      zip: "331",
      city: "Atlantis",
      timing: "yesterday",
      date: "2026-02-31",
      proSlug: "sofia-reyes",
      proSlugs: ["sofia-reyes"],
      photos: ["a.jpg", {}, "b.jpg"],
      extra: true,
    }),
    {
      phone: "305",
      serviceSlugs: ["floor-cleaning"],
      details: { bedrooms: "2", extras: ["Laundry"] },
      proSlug: "sofia-reyes",
      photos: ["a.jpg", "b.jpg"],
    }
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

test("links carry services, words, ZIP and pro", () => {
  const sources = { draft: { jobDescription: "old", serviceSlugs: ["floor-cleaning"], city: "San Jose" } };
  assert.equal(start("q=deep+clean", sources).jobDescription, "deep clean");
  assert.equal(start("q=++", sources).jobDescription, "old");
  assert.deepEqual(start("service=window-cleaning,nope,gutter-cleaning", sources).serviceSlugs, [
    "window-cleaning",
    "gutter-cleaning",
  ]);
  assert.deepEqual(start("service=nope", sources).serviceSlugs, ["floor-cleaning"]);
  assert.equal(start("zip=94110", sources).city, "San Francisco");
  assert.equal(start("zip=90210", sources).zip, "90210");
  assert.equal(start("zip=90210", sources).city, "San Jose");
  assert.equal(start("zip=abc", sources).zip, "");
  assert.equal(start("city=oakland", sources).city, "Oakland");
  assert.equal(start("city=nowhere", sources).city, "San Jose");
  assert.equal(start("city=oakland", { draft: { zip: "94110" } }).zip, "");
  assert.equal(start("city=oakland", { draft: { zip: "94612" } }).zip, "94612");
  assert.equal(start("pro=ana-ferreira", sources).proSlug, "ana-ferreira");
  assert.equal(start("pro=nobody", sources).proSlug, "");
});

test("questions follow the picked services", () => {
  const ids = (slugs) => questionsFor(slugs).map((q) => q.id);
  assert.ok(ids(["residential-cleaning"]).includes("bedrooms"));
  assert.deepEqual(ids(["gutter-cleaning"]), ["stories"]);
  assert.deepEqual(ids([]), []);
  const details = { bedrooms: "2", stories: "1 story", extras: ["Laundry", "Bring supplies"] };
  assert.deepEqual(
    answeredQuestions(["residential-cleaning"], details).map((a) => a.value),
    ["2", "Laundry, Bring supplies"]
  );
});

test("every service has a group and at least one question", () => {
  for (const { slug, group } of cleaningServices) {
    assert.ok(serviceGroups.some((g) => g.id === group), slug);
    assert.ok(questionsFor([slug]).length > 0, slug);
  }
  const slugs = cleaningServices.map((s) => s.slug);
  for (const slug of jobQuestions.flatMap((q) => q.services)) assert.ok(slugs.includes(slug), slug);
});

test("areas match the market and share no ZIP", () => {
  assert.deepEqual(areas.map((a) => a.name).sort(), [...market.cities].sort());
  const zips = areas.flatMap((a) => a.zips);
  assert.equal(new Set(zips).size, zips.length);
  assert.equal(areaByZip("94596").name, "Walnut Creek");
  assert.equal(areaByZip("90210"), null);
  const slugs = cleaningServices.map((s) => s.slug);
  for (const slug of areas.flatMap((a) => a.services)) assert.ok(slugs.includes(slug), slug);
});

test("a ZIP outside the list is accepted and marked for the team to check", () => {
  const form = { zip: "94014", city: "San Francisco" };
  assert.equal(failingFields(3, form).length, 0);
  assert.equal(isZipToCheck("94014"), true);
  assert.equal(isZipToCheck("94110"), false);
  assert.equal(isZipToCheck("940"), false);
  assert.equal(placeLabel("San Francisco", "94014"), "94014, near San Francisco (ZIP to check)");
  assert.equal(placeLabel("San Francisco", "94110"), "San Francisco, 94110");
  assert.equal(placeLabel("Oakland", ""), "Oakland");
});

test("home search", () => {
  assert.equal(searchTarget("", ""), "/request");
  assert.equal(searchTarget("window cleaning", "94110"), "/request?service=window-cleaning&zip=94110");
  assert.equal(searchTarget(" deep clean ", "331"), "/request?q=deep+clean");
  assert.equal(searchTarget("Plumbing leak", ""), "/categories/plumbing");
});
