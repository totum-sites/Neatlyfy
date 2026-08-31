import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import { categories } from "../data/categories";
import { getCategoryIcon } from "../lib/icons";

// Unsplash, keyword "residential cleaner" — same validated, content-checked
// photo already used for the Home CategoriesPreview tile (see Home.jsx /
// AUTOLOOP_LOG.md Fase 2). Reused here so the featured Cleaning tile matches
// what a visitor already saw on the homepage.
const CLEANING_TILE_IMAGE = "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80";

// /categories — composition-map.md "2 · Categories". The mockup's grid was
// specced for 7 categories (1 featured + 6 standard); the shipped data set
// has grown to 16 (see NEATLYFY-AUTOLOOP-PROMPT.md section 4), so the 15
// "soon" tiles use the same standard-tile treatment in a larger responsive
// grid instead of the fixed 3x2 the mockup showed. No pro/job counts are
// rendered on any tile — CI-01 (spec/seed-data.json) blocks invented
// aggregate numbers, and none of these categories have real data yet.
export default function Categories() {
  const [query, setQuery] = useState("");

  const cleaning = categories.find((c) => c.slug === "cleaning");
  const soonCategories = categories.filter((c) => c.slug !== "cleaning");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredSoon = normalizedQuery
    ? soonCategories.filter((c) => c.name.toLowerCase().includes(normalizedQuery))
    : soonCategories;
  const cleaningMatches = !normalizedQuery || cleaning.name.toLowerCase().includes(normalizedQuery);

  return (
    <div>
      <Seo
        title="Browse service categories"
        description="Cleaning is live today in Miami, FL. 15 more categories, from plumbing to pet care, are on the way."
        path="/categories"
      />

      <section className="py-section-md">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-small text-neutral-600">
            <Link to="/" className="hover:text-neutral-900">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-900">Categories</span>
          </nav>

          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-h2 text-neutral-900">Every job around the house.</h1>
              <p className="mt-2 max-w-prose68 text-body text-neutral-700">
                Cleaning is live today. Every other category is on its way. Join the list and we&apos;ll let you
                know the moment it opens in Miami.
              </p>
            </div>

            <div className="flex h-tap w-full items-center gap-2 rounded-full border border-hairline-strong bg-neutral-0 px-4 md:w-72">
              <Search size={18} className="shrink-0 text-neutral-500" />
              <label htmlFor="category-search" className="sr-only">
                Search a service
              </label>
              <input
                id="category-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a category"
                className="h-full w-full bg-transparent text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Category tabs — quick-jump bar above the grid. "All" always
              reads as selected since this page already shows every category;
              the Cleaning tab links straight to its detail page, and every
              "soon" tab is a disabled pill with a SOON badge instead of a
              link, since there's nowhere real to send it yet. */}
          <div className="scroll-row scroll-row-fade mt-6">
            <span className="inline-flex h-10 shrink-0 items-center rounded-full border border-brand-400 bg-brand-50 px-4 text-small font-semibold text-brand-700">
              All
            </span>
            {categories.map((cat) =>
              cat.status === "active" ? (
                <Link
                  key={cat.slug}
                  to={`/categories/${cat.slug}`}
                  className="inline-flex h-10 shrink-0 items-center rounded-full border border-hairline-strong px-4 text-small font-medium text-neutral-700 transition-colors duration-fast hover:border-brand-400 hover:text-neutral-900"
                >
                  {cat.name}
                </Link>
              ) : (
                <span
                  key={cat.slug}
                  aria-disabled="true"
                  className="inline-flex h-10 shrink-0 cursor-default items-center gap-1.5 rounded-full border border-hairline bg-neutral-50 px-4 text-small font-medium text-neutral-400"
                >
                  {cat.name}
                  <span className="rounded-sm bg-neutral-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                    Soon
                  </span>
                </span>
              )
            )}
          </div>

          {cleaningMatches && (
            <Link
              to="/categories/cleaning"
              className="group relative mt-8 block h-56 overflow-hidden rounded-lg sm:h-64"
            >
              <img
                src={CLEANING_TILE_IMAGE}
                alt="A bright, freshly cleaned bedroom"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-base group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-scrim-tile" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <span className="inline-flex w-fit items-center rounded-sm bg-brand-400 px-2 py-1 text-caption text-neutral-900">
                  Live now
                </span>
                <h2 className="mt-3 text-h3 text-neutral-0">Cleaning</h2>
                <p className="mt-1 text-small text-neutral-0/85">
                  14 services, from window washing to move-out cleans.
                </p>
              </div>
            </Link>
          )}

          {filteredSoon.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filteredSoon.map((cat) => {
                const Icon = getCategoryIcon(cat.icon);
                return (
                  <Link
                    key={cat.slug}
                    to={`/categories/${cat.slug}`}
                    className="flex min-h-[112px] flex-col justify-between rounded-lg border border-hairline bg-neutral-0 p-5 transition-colors duration-fast hover:border-brand-400"
                  >
                    <Icon size={20} className="text-neutral-500" />
                    <div className="mt-4">
                      <p className="text-h4 text-neutral-900">{cat.name}</p>
                      <p className="mt-1 text-caption text-neutral-500">Coming soon</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            !cleaningMatches && (
              <p className="mt-10 text-body text-neutral-600">
                No categories match &ldquo;{query}&rdquo;. Try a different word, or describe the job instead.
              </p>
            )
          )}
        </Container>
      </section>

      {/* DescribeCta — "faixa ink full-bleed" per composition-map.md */}
      <section className="bg-neutral-900 py-section-md">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-h3 text-neutral-0">
            Not sure which one you need? Tell us the job and we&apos;ll match you with the right pro.
          </p>
          <Button as={Link} to="/request" variant="outline_inverse" size="lg" className="w-full md:w-auto">
            Describe my job
          </Button>
        </Container>
      </section>
    </div>
  );
}
