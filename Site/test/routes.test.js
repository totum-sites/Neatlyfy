import { test } from "node:test";
import assert from "node:assert/strict";
import { PUBLIC_ROUTES, canHydrate, normalizePath } from "../src/lib/routes.js";
import { categories } from "../src/data/categories.js";
import { pros } from "../src/data/pros.js";

test("public routes come from the data files", () => {
  for (const { slug } of categories) assert.ok(PUBLIC_ROUTES.includes(`/categories/${slug}`), slug);
  for (const { slug } of pros) assert.ok(PUBLIC_ROUTES.includes(`/pros/${slug}`), slug);
  assert.equal(new Set(PUBLIC_ROUTES).size, PUBLIC_ROUTES.length);
  for (const app of ["/request", "/login", "/client", "/pro", "/pro/orders"]) {
    assert.ok(!PUBLIC_ROUTES.includes(app), app);
  }
});

test("trailing slashes are ignored, the root stays", () => {
  assert.equal(normalizePath("/"), "/");
  assert.equal(normalizePath("/about/"), "/about");
});

test("HTML is hydrated only on the path it was made for", () => {
  assert.ok(canHydrate("/", "/"));
  assert.ok(canHydrate("/about", "/about/"));
  assert.ok(!canHydrate("/", "/about"));
  assert.ok(!canHydrate("/", "/login"));
  assert.ok(!canHydrate(undefined, "/"));
});

test("404.html is hydrated only where the app also shows NotFound", () => {
  for (const path of ["/nope", "/categories/nope", "/pro/nope", "/pros/a/b"]) {
    assert.ok(canHydrate("404", path), path);
  }
  for (const path of ["/about", "/About", "/pros/nope", "/pros/1", "/pro/orders/OS-1001", "/login/"]) {
    assert.ok(!canHydrate("404", path), path);
  }
});
