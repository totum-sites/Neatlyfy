import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowUpDown } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import { cleaningServices } from "../data/cleaningServices";
import { getCleaningServiceIcon } from "../lib/icons";
import { formatPriceFrom } from "../lib/format";

const UNIT_FILTERS = [
  { id: "all", label: "All units" },
  { id: "job", label: "Per job" },
  { id: "hr", label: "Per hour" },
  { id: "load", label: "Per load" },
  { id: "custom", label: "Custom quote" },
];

const SORTERS = {
  default: () => 0,
  price_asc: (a, b) => (a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity),
  price_desc: (a, b) => (b.priceFrom ?? -1) - (a.priceFrom ?? -1),
  name_asc: (a, b) => a.name.localeCompare(b.name),
};

// /catalog/cleaning — a dense, table-first listing of all 14 cleaning
// sub-services, distinct from CategoryDetail.jsx's hero/marketing treatment
// of the same data (per NEATLYFY-AUTOLOOP-PROMPT.md Fase 4 scope: "pensado
// como página mais de catálogo/tabela"). Same source data
// (cleaningServices.js) and price formatting (lib/format.js) as
// CategoryDetail — this page just presents it differently.
export default function Catalog() {
  const [unitFilter, setUnitFilter] = useState("all");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    const list = cleaningServices.filter((s) => unitFilter === "all" || s.unit === unitFilter);
    const sorter = SORTERS[sort] || SORTERS.default;
    return [...list].sort(sorter);
  }, [unitFilter, sort]);

  return (
    <div>
      <Seo
        title="Cleaning services catalog"
        description={`All ${cleaningServices.length} cleaning services with starting prices, by billing unit. A prototype with sample data.`}
        path="/catalog/cleaning"
      />

      <section className="border-b border-hairline bg-neutral-0 py-section-sm">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-small text-neutral-500">
            <Link to="/" className="hover:text-neutral-900">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/categories/cleaning" className="hover:text-neutral-900">
              Cleaning
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-900">Catalog</span>
          </nav>
          <h1 className="mt-3 text-h2 text-neutral-900">Cleaning services catalog.</h1>
          <p className="mt-2 max-w-prose68 text-body text-neutral-700">
            All 14 cleaning services in one place, with starting prices. Filter by billing unit or sort by price.
            Every number below matches what pros quote from.
          </p>
        </Container>
      </section>

      {/* Filter bar */}
      <div className="sticky top-navbar-mobile z-sticky border-b border-hairline bg-neutral-0 md:top-navbar">
        <Container className="flex flex-wrap items-center gap-2 py-4">
          <div className="flex flex-1 flex-wrap gap-2">
            {UNIT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setUnitFilter(f.id)}
                className={`inline-flex h-10 items-center rounded-md border px-4 text-small font-medium transition-colors duration-fast ${
                  unitFilter === f.id
                    ? "border-brand-400 bg-brand-50 text-brand-700"
                    : "border-hairline-strong text-neutral-700 hover:border-brand-400"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-small text-neutral-700">
            <ArrowUpDown size={14} className="hidden sm:block" />
            Sort
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-10 rounded-md border border-hairline-strong bg-neutral-0 px-3 text-small text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value="default">Featured</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="name_asc">Name: A to Z</option>
            </select>
          </label>
        </Container>
      </div>

      <section className="py-section-md">
        <Container>
          <p className="text-small text-neutral-500">
            Showing {filtered.length} of {cleaningServices.length} services
          </p>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-lg border border-dashed border-hairline-strong p-10 text-center">
              <p className="text-h4 text-neutral-900">No services match that filter</p>
              <Button variant="outline" className="mt-4" onClick={() => setUnitFilter("all")}>
                Show all services
              </Button>
            </div>
          ) : (
            <>
              {/* Desktop / tablet — dense table */}
              <div className="mt-6 hidden overflow-hidden rounded-lg border border-hairline md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-hairline bg-neutral-50 text-small text-neutral-600">
                      <th className="px-5 py-3 font-semibold">Service</th>
                      <th className="px-5 py-3 font-semibold">Description</th>
                      <th className="px-5 py-3 font-semibold">Unit</th>
                      <th className="px-5 py-3 text-right font-semibold">Starting price</th>
                      <th className="px-5 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {filtered.map((service) => {
                      const Icon = getCleaningServiceIcon(service.slug);
                      return (
                        <tr key={service.slug} className="text-body text-neutral-900 hover:bg-neutral-50">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                                <Icon size={16} />
                              </div>
                              <span className="font-medium">{service.name}</span>
                            </div>
                          </td>
                          <td className="max-w-sm px-5 py-4 text-small text-neutral-600">{service.short}</td>
                          <td className="px-5 py-4 text-small capitalize text-neutral-600">
                            {service.unit === "hr" ? "Hourly" : service.unit === "job" ? "Per job" : service.unit === "load" ? "Per load" : "Custom"}
                          </td>
                          <td className="px-5 py-4 text-right font-semibold">
                            {formatPriceFrom(service.priceFrom, service.unit)}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Button as={Link} to={`/request?service=${service.slug}`} variant="ghost" size="sm">
                              Request
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile — stacked cards */}
              <div className="mt-6 space-y-3 md:hidden">
                {filtered.map((service) => {
                  const Icon = getCleaningServiceIcon(service.slug);
                  return (
                    <div key={service.slug} className="rounded-lg border border-hairline bg-neutral-0 p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                          <Icon size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-h4 text-neutral-900">{service.name}</h3>
                            <span className="shrink-0 text-small font-semibold text-neutral-900">
                              {formatPriceFrom(service.priceFrom, service.unit)}
                            </span>
                          </div>
                          <p className="mt-1 text-small text-neutral-600">{service.short}</p>
                        </div>
                      </div>
                      <Button as={Link} to={`/request?service=${service.slug}`} variant="outline" className="mt-3 w-full">
                        Request this service
                      </Button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <p className="mt-6 text-caption text-neutral-500">
            Prices shown are starting estimates from pros on Neatlyfy. Final cost depends on job size, condition, and
            location. You&apos;ll always see the full quote before booking.
          </p>
        </Container>
      </section>

      <section className="bg-neutral-900 py-section-md">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-h2 text-neutral-0">Not sure which service you need?</h2>
            <p className="mt-3 text-bodyLarge text-neutral-0/80">
              Describe the job in your own words and we&apos;ll match you with pros who cover it.
            </p>
          </div>
          <Button as={Link} to="/request" size="lg" className="w-full md:w-auto">
            Describe my job
          </Button>
        </Container>
      </section>
    </div>
  );
}
