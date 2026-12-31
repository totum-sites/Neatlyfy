import { test } from "node:test";
import assert from "node:assert/strict";
import { FIELD_VALIDATORS as v, STEPS, failingFields } from "../src/lib/requestValidators.js";
import { EMPTY_FORM, clampStep, initialDraft, matchPros, sanitizeDraft } from "../src/lib/requestDraft.js";
import { answeredQuestions, jobQuestions, questionsFor } from "../src/data/jobQuestions.js";
import { cleaningServices, serviceGroups } from "../src/data/cleaningServices.js";
import { areas, areaByZip } from "../src/data/areas.js";
import { market } from "../src/data/market.js";
import { searchTarget } from "../src/lib/search.js";

const full = {
  ...EMPTY_FORM,
  serviceSlugs: ["residential-cleaning"],
  zip: "33131",
  neighborhood: "Brickell",
  timing: "specific-date",
  date: "2027-01-15",
  name: "Jane",
  phone: "(305) 555 0123",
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

test("name and phone", () => {
  assert.equal(v.name({ name: "   " }), "Enter your name.");
  assert.match(v.phone({ phone: "305 555" }), /10 digits/);
  assert.equal(v.phone({ phone: "+1 (305) 555-0123" }), null);
});

test("a service or a description is enough to start", () => {
  assert.match(v.serviceSlugs(EMPTY_FORM), /Pick at least one/);
  assert.match(v.serviceSlugs({ ...EMPTY_FORM, jobDescription: "  " }), /Pick at least one/);
  assert.equal(v.serviceSlugs({ ...EMPTY_FORM, jobDescription: "deep clean" }), null);
  assert.equal(v.serviceSlugs({ ...EMPTY_FORM, serviceSlugs: ["floor-cleaning"] }), null);
});

test("ZIP and neighborhood", () => {
  for (const zip of ["", "331", "3313a", "331311"]) assert.match(v.zip({ zip }), /5-digit/, zip);
  assert.equal(v.zip({ zip: "33131" }), null);
  assert.match(v.neighborhood({ neighborhood: "" }), /neighborhood/);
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
      neighborhood: "Atlantis",
      timing: "yesterday",
      date: "2026-02-31",
      proSlugs: ["sofia-reyes", "nobody", "sofia-reyes"],
      photos: ["a.jpg", {}, "b.jpg"],
      extra: true,
    }),
    {
      phone: "305",
      serviceSlugs: ["floor-cleaning"],
      details: { bedrooms: "2", extras: ["Laundry"] },
      proSlugs: ["sofia-reyes"],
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
  const sources = { draft: { jobDescription: "old", serviceSlugs: ["floor-cleaning"], neighborhood: "Kendall" } };
  assert.equal(start("q=deep+clean", sources).jobDescription, "deep clean");
  assert.equal(start("q=++", sources).jobDescription, "old");
  assert.deepEqual(start("service=window-cleaning,nope,gutter-cleaning", sources).serviceSlugs, [
    "window-cleaning",
    "gutter-cleaning",
  ]);
  assert.deepEqual(start("service=nope", sources).serviceSlugs, ["floor-cleaning"]);
  assert.equal(start("zip=33131", sources).neighborhood, "Brickell");
  assert.equal(start("zip=90210", sources).zip, "90210");
  assert.equal(start("zip=90210", sources).neighborhood, "Kendall");
  assert.equal(start("zip=abc", sources).zip, "");
  assert.deepEqual(start("pro=ana-ferreira", sources).proSlugs, ["ana-ferreira"]);
  assert.deepEqual(start("pro=nobody", sources).proSlugs, []);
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
  assert.deepEqual(areas.map((a) => a.name).sort(), [...market.neighborhoods].sort());
  const zips = areas.flatMap((a) => a.zips);
  assert.equal(new Set(zips).size, zips.length);
  assert.equal(areaByZip("33133").name, "Coconut Grove");
  assert.equal(areaByZip("90210"), null);
  const slugs = cleaningServices.map((s) => s.slug);
  for (const slug of areas.flatMap((a) => a.services)) assert.ok(slugs.includes(slug), slug);
});

test("matching pros: only who does the job, neighbors first", () => {
  const list = matchPros({ serviceSlugs: ["residential-cleaning"], neighborhood: "Brickell" });
  assert.ok(list.length > 0);
  assert.ok(list.every((p) => p.services.includes("residential-cleaning")));
  assert.equal(list[0].neighborhood, "Brickell");
});

test("home search", () => {
  assert.equal(searchTarget("", ""), "/request");
  assert.equal(searchTarget("window cleaning", "33131"), "/request?service=window-cleaning&zip=33131");
  assert.equal(searchTarget(" deep clean ", "331"), "/request?q=deep+clean");
  assert.equal(searchTarget("Plumbing leak", ""), "/categories/plumbing");
});
