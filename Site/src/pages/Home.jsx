import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Timer,
  Wallet,
  MessageSquare,
  Users,
  CheckCircle2,
  Star,
} from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { categories } from "../data/categories";
import { cleaningServices } from "../data/cleaningServices";
import { pros } from "../data/pros";
import { getCategoryIcon, getCleaningServiceIcon } from "../lib/icons";
import { formatPriceFrom } from "../lib/format";
import { market } from "../data/market";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../lib/seo";

// Schema.org LocalBusiness — every field maps to a fact already established
// elsewhere in the app (name/description mirror index.html, address/areaServed
// mirror data/market.js). No aggregateRating, telephone, or sameAs: Neatlyfy
// has no real reviews yet (CI-01) and no real phone or social accounts yet
// (Footer.jsx's social links are still "#" placeholders) — publishing those
// in structured data would be worse than omitting them, since search engines
// treat JSON-LD as a factual claim, not decorative copy.
const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Neatlyfy",
  description: "Real cleaners. Fair prices. No pressure. A marketplace connecting Miami homeowners with background-checked cleaning pros.",
  url: SITE_URL,
  image: DEFAULT_OG_IMAGE,
  address: {
    "@type": "PostalAddress",
    addressLocality: market.city,
    addressRegion: market.state,
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: `${market.city}, ${market.state}`,
  },
};

// Unsplash, keyword "cleaning service" — a pro wiping down a window in
// gloves. Chosen (and pixel-checked) over source.unsplash.com, which now
// 503s: every image on this page is a direct images.unsplash.com/<photo-id>
// URL, verified to resolve before use. See AUTOLOOP_LOG.md.
const HERO_IMAGE = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80";
// Unsplash, keyword "residential cleaner" — a bright, freshly made bedroom.
const CLEANING_TILE_IMAGE = "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80";

const HERO_CHIP_SLUGS = ["cleaning", "plumbing", "electrical", "moving", "painting"];

const TRUST_ITEMS = [
  { Icon: ShieldCheck, label: "Every pro background checked" },
  { Icon: Timer, label: "Verified within 48 hours" },
  { Icon: Wallet, label: "Pros pay to quote. You never do." },
];

const HOW_IT_WORKS = [
  {
    Icon: MessageSquare,
    step: "1",
    title: "Tell us the job",
    text: "Answer a few quick questions about what you need done and when.",
  },
  {
    Icon: Users,
    step: "2",
    title: "Get matched with local pros",
    text: "We send your request to background-checked pros near you (up to five).",
  },
  {
    Icon: CheckCircle2,
    step: "3",
    title: "Compare and hire",
    text: "Review quotes, check credentials, and pick who does the work. You never pay to ask.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/request?q=${encodeURIComponent(q)}` : "/request");
  }

  const heroChips = HERO_CHIP_SLUGS.map((slug) => categories.find((c) => c.slug === slug)).filter(Boolean);
  const otherCategories = categories.filter((c) => c.slug !== "cleaning").slice(0, 6);
  const featuredServices = cleaningServices.slice(0, 8);
  const featuredPros = pros.slice(0, 4);

  return (
    <div>
      <Seo
        title="Neatlyfy: Find a pro, not a headache."
        description="Real cleaners. Fair prices. No pressure. Residential, office and post-construction cleaning in Miami, FL."
        path="/"
        image={HERO_IMAGE}
      >
        <script type="application/ld+json">{JSON.stringify(LOCAL_BUSINESS_JSON_LD)}</script>
      </Seo>

      {/* Hero — composition-map.md "1 · Home" */}
      <section className="relative flex h-[78vh] min-h-[560px] items-end overflow-hidden md:h-[82vh]">
        <img
          src={HERO_IMAGE}
          alt="A cleaning professional in yellow gloves wiping down a window"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-scrim" aria-hidden="true" />

        <Container className="relative z-10 pb-14 md:pb-20">
          <div className="max-w-[720px]">
            <h1 className="text-display text-neutral-0">Find a pro, not a headache.</h1>
            <p className="mt-4 max-w-prose68 text-bodyLarge text-neutral-0/[.88]">
              Real pros. Local prices. No pressure.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-8 flex w-full max-w-xl flex-col gap-2 md:flex-row md:items-center md:gap-1.5 md:rounded-full md:bg-neutral-0 md:p-1.5 md:shadow-md"
            >
              <label htmlFor="hero-search" className="sr-only">
                What do you need done?
              </label>
              <div className="flex h-tap items-center gap-2 rounded-full bg-neutral-0 px-4 shadow-md md:h-11 md:flex-1 md:rounded-full md:shadow-none">
                <Search size={20} className="shrink-0 text-neutral-500" />
                <input
                  id="hero-search"
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What do you need done?"
                  className="h-full w-full bg-transparent text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                />
              </div>
              <Button type="submit" size="md" className="w-full md:w-auto">
                Find pros
              </Button>
            </form>

            <div className="scroll-row scroll-row-fade mt-5" aria-label="Popular categories">
              {heroChips.map((cat) => {
                const Icon = getCategoryIcon(cat.icon);
                return (
                  <Link
                    key={cat.slug}
                    to={`/categories/${cat.slug}`}
                    className="inline-flex h-tap items-center gap-2 whitespace-nowrap rounded-full border border-neutral-0/30 bg-neutral-0/10 px-4 text-small font-medium text-neutral-0 backdrop-blur-sm transition-colors duration-fast hover:bg-neutral-0/20"
                  >
                    <Icon size={16} />
                    {cat.name}
                  </Link>
                );
              })}
              <Link
                to="/categories"
                className="inline-flex h-tap items-center gap-1 whitespace-nowrap rounded-full border border-neutral-0/30 px-4 text-small font-medium text-neutral-0 transition-colors duration-fast hover:bg-neutral-0/10"
              >
                More
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* TrustStrip — honest structural claims only, no invented aggregate stats (CI-01) */}
      <section className="border-y border-hairline bg-neutral-0 py-section-sm">
        <Container className="grid gap-6 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {TRUST_ITEMS.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 pt-6 first:pt-0 sm:justify-center sm:px-6 sm:pt-0">
              <Icon size={20} className="shrink-0 text-brand-400" />
              <span className="text-body text-neutral-700">{label}</span>
            </div>
          ))}
        </Container>
      </section>

      {/* HowItWorks — inherited from the PRD, absent from the approved mockup per composition-map.md */}
      <section className="py-section-md">
        <Container>
          <h2 className="text-h2 text-neutral-900">How Neatlyfy works</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {HOW_IT_WORKS.map(({ Icon, step, title, text }) => (
              <div key={step}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Icon size={22} />
                </div>
                <p className="mt-4 font-mono text-eyebrow uppercase text-neutral-500">Step {step}</p>
                <h3 className="mt-1 text-h4 text-neutral-900">{title}</h3>
                <p className="mt-2 text-body text-neutral-700">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CategoriesPreview — "categorias em destaque" */}
      <section className="border-t border-hairline py-section-md">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-eyebrow uppercase text-neutral-500">Categories</p>
              <h2 className="mt-2 text-h2 text-neutral-900">One place for every home service.</h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex min-h-tap items-center gap-1 text-body font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
            >
              See all {categories.length} categories
              <ArrowRight size={16} />
            </Link>
          </div>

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
              <h3 className="mt-3 text-h3 text-neutral-0">Cleaning</h3>
              <p className="mt-1 text-small text-neutral-0/85">14 services, from window washing to move-out cleans.</p>
            </div>
          </Link>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {otherCategories.map((cat) => {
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
        </Container>
      </section>

      {/* Cleaning services grid */}
      <section className="py-section-md">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-eyebrow uppercase text-neutral-500">Cleaning</p>
              <h2 className="mt-2 text-h2 text-neutral-900">14 ways we keep your place spotless.</h2>
            </div>
            <Link
              to="/categories/cleaning"
              className="inline-flex min-h-tap items-center gap-1 text-body font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
            >
              View all cleaning services
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => {
              const Icon = getCleaningServiceIcon(service.slug);
              return (
                <Card key={service.slug} className="flex flex-col gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-h4 text-neutral-900">{service.name}</h4>
                    <p className="mt-1 text-small text-neutral-600">{service.short}</p>
                  </div>
                  <p className="mt-auto text-small font-semibold text-neutral-800">
                    {formatPriceFrom(service.priceFrom, service.unit)}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FeaturedPros — "prova social honesta/placeholder". Individual mock pro
          numbers are an established Fase 1 precedent (see src/data/pros.js);
          no site-wide aggregate stat is shown here (blocked by CI-01). */}
      <section className="border-t border-hairline py-section-md">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-eyebrow uppercase text-neutral-500">Building our community</p>
              <h2 className="mt-2 text-h2 text-neutral-900">Meet a few of our cleaning pros.</h2>
            </div>
            <Link
              to="/pros"
              className="inline-flex min-h-tap items-center gap-1 text-body font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
            >
              See all pros
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPros.map((pro) => (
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

      {/* ProCta — "faixa ink, convite ao lado da oferta" */}
      <section className="bg-neutral-900 py-section-md">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-eyebrow uppercase text-muted-inverse">For pros</p>
            <h2 className="mt-2 text-h2 text-neutral-0">Are you a cleaning pro? Work is waiting.</h2>
            <p className="mt-3 text-bodyLarge text-neutral-0/80">
              Set your trades, set your weekly budget, and get matched with real jobs near you. No subscription, no
              monthly fee.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button as={Link} to="/become-a-pro" size="lg" className="w-full sm:w-auto">
              Become a pro
            </Button>
            <Button as={Link} to="/become-a-pro" variant="outline_inverse" size="lg" className="w-full sm:w-auto">
              See how pricing works
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
