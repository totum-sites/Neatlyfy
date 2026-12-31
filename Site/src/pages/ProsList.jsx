import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, ShieldCheck, X } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { pros } from "../data/pros";
import { cleaningServices } from "../data/cleaningServices";
import * as storage from "../lib/localStorage";
import { market } from "../data/market";
import Avatar from "../components/shared/Avatar";
import { useHydrated } from "../lib/useHydrated";

const NEIGHBORHOODS = [...new Set(pros.map((p) => p.neighborhood))].sort();

const SORTERS = {
  best_match: () => 0,
  top_rated: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  most_experienced: (a, b) => b.yearsExperience - a.yearsExperience,
  most_reviewed: (a, b) => b.reviewCount - a.reviewCount,
};

function serviceName(slug) {
  return cleaningServices.find((s) => s.slug === slug)?.name || slug;
}

// /pros — composition-map.md "4 · Pros list". All pros in src/data/pros.js
// are cleaning pros (the only live category), so this list is effectively
// "cleaning pros in Miami" until a second category ships. Filters run
// client-side over the real local array — no fake pagination, no invented
// counts.
export default function ProsList() {
  const [serviceFilter, setServiceFilter] = useState("all");
  const [areaFilter, setAreaFilter] = useState("all");
  const [sort, setSort] = useState("best_match");

  // The saved request only exists in the browser, not in the prerendered HTML.
  const hydrated = useHydrated();
  const request = useMemo(() => (hydrated ? storage.get("request") : null), [hydrated]);

  const filtered = useMemo(() => {
    let list = pros.filter((pro) => {
      const matchesService = serviceFilter === "all" || pro.services.includes(serviceFilter);
      const matchesArea = areaFilter === "all" || pro.neighborhood === areaFilter;
      return matchesService && matchesArea;
    });
    const sorter = SORTERS[sort] || SORTERS.best_match;
    return [...list].sort(sorter);
  }, [serviceFilter, areaFilter, sort]);

  const hasFilters = serviceFilter !== "all" || areaFilter !== "all";

  function clearFilters() {
    setServiceFilter("all");
    setAreaFilter("all");
  }

  return (
    <div>
      {/* Static copy, not filtered.length-dependent — SEO metadata should
          describe the page's stable purpose, not whatever client-side filter
          state happens to be active on a given visit. */}
      <Seo
        title={`Cleaning pros in ${market.city}, ${market.state}`}
        description="Browse background-checked cleaning pros. Filter by service and area, compare ratings and experience, and view full profiles."
        path="/pros"
      />

      <section className="border-b border-hairline bg-neutral-0 py-section-sm">
        <Container>
          <p className="font-mono text-eyebrow uppercase text-neutral-500">Cleaning pros</p>
          <h1 className="mt-2 text-h2 text-neutral-900">
            {filtered.length} {filtered.length === 1 ? "pro" : "pros"} in Miami, FL
          </h1>
          <p className="mt-2 max-w-prose68 text-body text-neutral-700">
            Every pro is background checked before they ever see your address.
          </p>
        </Container>
      </section>

      {/* FilterBar — sticky per composition-map.md, real client-side filters */}
      <div className="sticky top-navbar-mobile z-sticky border-b border-hairline bg-neutral-0 md:top-navbar">
        <Container className="flex flex-wrap items-center gap-3 py-4">
          <label className="flex items-center gap-2 text-small text-neutral-700">
            Service
            <select
              value={serviceFilter}
              onChange={(event) => setServiceFilter(event.target.value)}
              className="h-10 rounded-full border border-hairline-strong bg-neutral-0 px-3 text-small text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="all">All services</option>
              {cleaningServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-small text-neutral-700">
            Area
            <select
              value={areaFilter}
              onChange={(event) => setAreaFilter(event.target.value)}
              className="h-10 rounded-full border border-hairline-strong bg-neutral-0 px-3 text-small text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="all">All areas</option>
              {NEIGHBORHOODS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-small font-medium text-neutral-900 hover:text-brand-700 hover:underline"
            >
              <X size={14} />
              Clear filters
            </button>
          )}

          <label className="flex items-center gap-2 text-small text-neutral-700 sm:ml-auto">
            Sort
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-10 rounded-full border border-hairline-strong bg-neutral-0 px-3 text-small text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="best_match">Best match</option>
              <option value="top_rated">Top rated</option>
              <option value="most_experienced">Most experienced</option>
              <option value="most_reviewed">Most reviewed</option>
            </select>
          </label>
        </Container>
      </div>

      <section className="py-section-md">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {filtered.length === 0 ? (
              <div className="rounded-lg border border-dashed border-hairline-strong p-10 text-center">
                <p className="text-h4 text-neutral-900">No pros match those filters</p>
                <p className="mt-2 text-body text-neutral-600">Try a different service or area.</p>
                <Button variant="outline" className="mt-4" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filtered.map((pro) => (
                  <Card key={pro.id} className="flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                      <Avatar pro={pro} className="h-avatarMd w-avatarMd text-[32px]" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-h4 text-neutral-900">{pro.name}</p>
                          {pro.credentials.includes("background_checked") && (
                            <ShieldCheck size={16} className="shrink-0 text-brand-600" aria-label="Background checked" />
                          )}
                        </div>
                        <p className="truncate text-small text-neutral-600">{pro.business}</p>
                        <div className="mt-1 flex items-center gap-1 text-small text-neutral-700">
                          <Star size={14} className="fill-star text-star" />
                          <span className="font-semibold">{pro.rating.toFixed(1)}</span>
                          <span className="text-neutral-500">({pro.reviewCount})</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {pro.services.slice(0, 3).map((slug) => (
                        <span
                          key={slug}
                          className="inline-flex items-center rounded-full bg-neutral-50 px-2.5 py-1 text-caption text-neutral-700"
                        >
                          {serviceName(slug)}
                        </span>
                      ))}
                      {pro.services.length > 3 && (
                        <span className="inline-flex items-center rounded-full bg-neutral-50 px-2.5 py-1 text-caption text-neutral-500">
                          +{pro.services.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-hairline pt-3 text-small text-neutral-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={14} />
                        {pro.neighborhood}
                      </span>
                      <span>{pro.yearsExperience} yrs experience</span>
                    </div>

                    <Button as={Link} to={`/pros/${pro.slug}`} variant="outline" className="w-full">
                      View profile
                    </Button>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[136px]">
              <Card>
                {request ? (
                  <>
                    <h2 className="text-h4 text-neutral-900">Your request</h2>
                    <dl className="mt-4 space-y-3 border-t border-hairline pt-4 text-small">
                      <div className="flex justify-between gap-3">
                        <dt className="text-neutral-500">Service</dt>
                        <dd className="text-right font-medium text-neutral-900">
                          {request.categoryName}
                          {request.serviceNames?.length ? ` · ${request.serviceNames.join(", ")}` : ""}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-neutral-500">Area</dt>
                        <dd className="text-right font-medium text-neutral-900">{request.neighborhood}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-neutral-500">Timing</dt>
                        <dd className="text-right font-medium text-neutral-900">{request.timingLabel}</dd>
                      </div>
                    </dl>
                    <Button as={Link} to="/request?edit=1" variant="outline" className="mt-5 w-full">
                      Edit request
                    </Button>
                  </>
                ) : (
                  <>
                    <h2 className="text-h4 text-neutral-900">Haven&apos;t posted a job yet?</h2>
                    <p className="mt-2 text-small text-neutral-600">
                      Tell us what you need and we&apos;ll bring the quotes to you.
                    </p>
                    <Button as={Link} to="/request" className="mt-4 w-full">
                      Describe my job
                    </Button>
                  </>
                )}
              </Card>
              <p className="mt-3 text-caption text-neutral-500">Pros pay to quote. You never do.</p>
            </div>
          </aside>
        </Container>
      </section>
    </div>
  );
}
