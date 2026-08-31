import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Timer, Wallet, Star, ChevronRight } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { cleaningServices } from "../data/cleaningServices";
import { pros } from "../data/pros";
import { getCleaningServiceIcon } from "../lib/icons";
import { market } from "../data/market";
import { SITE_URL } from "../lib/seo";

// Schema.org Service — describes the one live category (Cleaning), not an
// individual pro or a specific job. provider mirrors the LocalBusiness used
// on Home.jsx by name/url only (no duplicate address block, no invented
// rating). offers/priceRange intentionally omitted: the 14 sub-services have
// a wide, varying "from" price (data/cleaningServices.js) with no single
// meaningful floor/ceiling to publish as one number.
const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Cleaning",
  name: "Cleaning services",
  description:
    "14 cleaning services, from window washing to move-out cleans, delivered by background-checked pros.",
  provider: {
    "@type": "LocalBusiness",
    name: "Neatlyfy",
    url: SITE_URL,
  },
  areaServed: {
    "@type": "City",
    name: `${market.city}, ${market.state}`,
  },
};

// Unsplash, keyword "cleaning service" — a gloved hand spraying a wood
// surface. Verified to resolve (see AUTOLOOP_LOG.md); distinct from the
// Home hero photo so the two pages don't repeat an image.
const HERO_IMAGE = "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1600&q=80";
// Unsplash, keyword "residential cleaner" — a bright, freshly cleaned kitchen.
const RESIDENTIAL_IMAGE =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80";
// Unsplash, keyword "commercial cleaning" — a tidy, well-lit modern office.
const COMMERCIAL_IMAGE = "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80";

const TRUST_ROWS = [
  { Icon: ShieldCheck, label: "Background checked & insured" },
  { Icon: Timer, label: "Verified within 48 hours" },
  { Icon: Wallet, label: "Pros pay to quote. You never do." },
];

// /categories/cleaning — the only active category in the MVP.
export default function CategoryDetail() {
  const cleaningPros = pros.slice(0, 3);

  return (
    <div>
      <Seo
        title="Cleaning services in Miami, FL"
        description="14 cleaning services, from window washing to move-out cleans. Every pro is background checked before they ever see your address."
        path="/categories/cleaning"
        image={HERO_IMAGE}
      >
        <script type="application/ld+json">{JSON.stringify(SERVICE_JSON_LD)}</script>
      </Seo>

      {/* Hero band */}
      <section className="relative flex min-h-[320px] items-end overflow-hidden py-section-sm md:min-h-[420px]">
        <img
          src={HERO_IMAGE}
          alt="A gloved hand spraying cleaning solution on a wood surface"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-scrim" aria-hidden="true" />

        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-small text-neutral-0/80">
            <Link to="/" className="hover:text-neutral-0">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/categories" className="hover:text-neutral-0">
              Categories
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-0">Cleaning</span>
          </nav>

          <h1 className="mt-4 text-display text-neutral-0">Cleaning</h1>
          <p className="mt-3 max-w-prose68 text-bodyLarge text-neutral-0/[.88]">
            14 services, from window washing to move-out cleans. Every pro is background checked before they ever
            see your address.
          </p>
          <Button as={Link} to="/request?category=cleaning" size="lg" className="mt-6">
            Post a cleaning job
          </Button>
        </Container>
      </section>

      {/* Sub-nav — Catalog is a sub-page of this category, not a top-level
          nav item (see Navbar.jsx); this is the only place it's linked from.
          "Overview" is this page itself. */}
      <div className="border-b border-hairline bg-neutral-0">
        <Container className="flex items-center gap-6 py-3 text-small font-medium">
          <span className="text-brand-700">Overview</span>
          <Link to="/catalog/cleaning" className="text-neutral-600 hover:text-neutral-900">
            Catalog
          </Link>
          <Link to="/pros" className="text-neutral-600 hover:text-neutral-900">
            Pros
          </Link>
        </Container>
      </div>

      {/* Trust row */}
      <section className="border-b border-hairline bg-neutral-0 py-section-sm">
        <Container className="grid gap-6 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {TRUST_ROWS.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 pt-6 first:pt-0 sm:justify-center sm:px-6 sm:pt-0">
              <Icon size={20} className="shrink-0 text-brand-400" />
              <span className="text-body text-neutral-700">{label}</span>
            </div>
          ))}
        </Container>
      </section>

      {/* All 14 sub-services */}
      <section className="py-section-md">
        <Container>
          <p className="font-mono text-eyebrow uppercase text-neutral-500">What we cover</p>
          <h2 className="mt-2 text-h2 text-neutral-900">Every cleaning service, one request away.</h2>
          <p className="mt-3 max-w-prose68 text-body text-neutral-700">
            Pick a service below or describe the job in your own words. Either way, pros who cover it can send you
            a quote.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cleaningServices.map((service) => {
              const Icon = getCleaningServiceIcon(service.slug);
              return (
                <Card
                  key={service.slug}
                  as={Link}
                  to="/request?category=cleaning"
                  className="flex flex-col gap-3 hover:border-brand-400"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-h4 text-neutral-900">{service.name}</h3>
                    <p className="mt-1 text-small text-neutral-600">{service.short}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <Button as={Link} to="/request?category=cleaning" size="lg">
              Build your cleaning package
              <ArrowRight size={16} />
            </Button>
          </div>
        </Container>
      </section>

      {/* Residential vs commercial photo strip */}
      <section className="border-t border-hairline py-section-md">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src={RESIDENTIAL_IMAGE}
                alt="A bright, freshly cleaned residential kitchen"
                className="h-56 w-full object-cover"
              />
              <div className="bg-neutral-0 p-5">
                <h3 className="text-h4 text-neutral-900">Residential</h3>
                <p className="mt-1 text-small text-neutral-600">
                  Standard, deep, and move-in/out cleaning for houses, condos, and apartments.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg">
              <img
                src={COMMERCIAL_IMAGE}
                alt="A tidy, well-lit modern office space"
                className="h-56 w-full object-cover"
              />
              <div className="bg-neutral-0 p-5">
                <h3 className="text-h4 text-neutral-900">Commercial</h3>
                <p className="mt-1 text-small text-neutral-600">
                  Reliable janitorial service for offices, retail, and short-term rentals.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured cleaning pros */}
      <section className="py-section-md">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-eyebrow uppercase text-neutral-500">Building our community</p>
              <h2 className="mt-2 text-h2 text-neutral-900">Cleaning pros on Neatlyfy.</h2>
            </div>
            <Link
              to="/pros"
              className="inline-flex min-h-tap items-center gap-1 text-body font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
            >
              See all pros
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {cleaningPros.map((pro) => (
              <Card key={pro.id} className="flex flex-col items-center gap-3 text-center">
                <img
                  src={pro.avatar}
                  alt={`${pro.name}, ${pro.business}`}
                  className="h-avatarMd w-avatarMd rounded-full object-cover"
                />
                <div>
                  <p className="text-h4 text-neutral-900">{pro.name}</p>
                  <p className="text-small text-neutral-600">{pro.business}</p>
                </div>
                <div className="flex items-center gap-1 text-small text-neutral-700">
                  <Star size={14} className="fill-star text-star" />
                  <span className="font-semibold">{pro.rating.toFixed(1)}</span>
                  <span className="text-neutral-500">({pro.reviewCount})</span>
                </div>
                <p className="text-caption text-neutral-500">{pro.neighborhood}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="bg-neutral-900 py-section-md">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-h2 text-neutral-0">Ready to get it done?</h2>
            <p className="mt-3 text-bodyLarge text-neutral-0/80">
              Tell us the job. We cap it at five pros so they actually reply.
            </p>
          </div>
          <Button as={Link} to="/request?category=cleaning" size="lg" className="w-full md:w-auto">
            Post a cleaning job
          </Button>
        </Container>
      </section>
    </div>
  );
}
