import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BadgeCheck, ClipboardList, MapPin, Search, UsersRound } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import CtaBanner from "../components/shared/CtaBanner";
import Seo from "../components/shared/Seo";
import Photo from "../components/shared/Photo";
import ProStrip from "../components/shared/ProStrip";
import ServiceCard from "../components/shared/ServiceCard";
import TrustStrip from "../components/shared/TrustStrip";
import { heroPhoto } from "../lib/photos";
import { HOME_HERO_SIZES } from "../lib/heroPhoto";
import { cleaningServices } from "../data/cleaningServices";
import { featuredServices } from "../data/navMenu";
import { pros } from "../data/pros";
import { market } from "../data/market";
import { searchTarget } from "../lib/search";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../lib/seo";

// Schema.org LocalBusiness: every field maps to a fact already established
// elsewhere in the app (name/description mirror index.html, address/areaServed
// mirror data/market.js). No aggregateRating, telephone, or sameAs: Neatlyfy
// has no real reviews yet (CI-01) and no real phone or social accounts yet
// (Footer.jsx's social links are still "#" placeholders). Publishing those
// in structured data would be worse than omitting them, since search engines
// treat JSON-LD as a factual claim, not decorative copy.
const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Neatlyfy",
  description: "Real cleaners. Fair prices. No pressure. Tell us the job and we match you with a background-checked cleaning pro in Miami.",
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

const POPULAR = [
  { slug: "residential-cleaning", label: "House cleaning" },
  { slug: "window-cleaning", label: "Windows" },
  { slug: "floor-cleaning", label: "Floors" },
];

const HOW_IT_WORKS = [
  { Icon: ClipboardList, title: "Tell us the job", text: "Choose a service, then describe what you need and when." },
  {
    Icon: UsersRound,
    title: "We find the right pro",
    text: "Our team matches the job with one background-checked pro near you.",
  },
  {
    Icon: BadgeCheck,
    title: "Say yes to the price",
    text: "See the quote and the pro's profile first. Nothing is booked until you agree.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [zip, setZip] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    navigate(searchTarget(query, zip));
  }

  return (
    <div>
      <Seo
        title="Neatlyfy: Find a pro, not a headache."
        description="Real cleaners. Fair prices. No pressure. Residential, office and post-construction cleaning in Miami, FL."
        path="/"
      >
        <script type="application/ld+json">{JSON.stringify(LOCAL_BUSINESS_JSON_LD)}</script>
      </Seo>

      <section className="relative mx-3 flex min-h-[600px] items-end overflow-hidden rounded-[19px] bg-[#0d281f] text-neutral-0 sm:mx-7 sm:min-h-[clamp(530px,41.6vw,720px)] sm:items-center sm:rounded-[26px]">
        <Photo
          photo={heroPhoto}
          sizes={HOME_HERO_SIZES}
          portrait
          priority
          alt="A smiling cleaning professional wiping a sunny window"
          className="absolute inset-x-0 top-0 h-[66%] w-full object-cover object-[50%_0%] sm:h-full sm:object-[42%_35%] lg:object-[65%_35%]"
        />
        <div className="absolute inset-0 bg-scrim-hero-mobile sm:hidden" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-scrim-hero sm:block" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-container px-4 pb-5 pt-[200px] sm:px-10 sm:py-10 lg:px-[calc(clamp(20px,calc(9vw-30px),100px)-28px)]">
          <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.1em] sm:text-[12px]">
            <span className="h-2 w-2 rounded-full bg-[#53efb5] ring-4 ring-[#52e4ab]/15" aria-hidden="true" />
            Now serving {market.city}, {market.state}
          </p>
          <h1 className="mt-4 text-[clamp(2.125rem,11vw,3.5rem)] font-bold leading-[1.01] tracking-[-0.062em] sm:mt-6 sm:text-[clamp(3.25rem,5.65vw,5.375rem)]">
            Find a pro,
            <br />
            not a{" "}
            <span className="relative whitespace-nowrap">
              headache.
              <svg
                viewBox="0 0 350 20"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute bottom-[-7%] left-[1%] h-[17%] w-[98%]"
              >
                <path d="M4 16 Q156 -4 344 12 Q351 16 343 16 Q174 7 8 20Z" fill="#4ee8ad" />
              </svg>
            </span>
          </h1>
          <p className="mt-4 text-body tracking-[-0.014em] text-[#f1f8f4] sm:mt-6 sm:text-[21px]">
            Real pros. Local prices. No pressure.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-4 grid w-full gap-1 rounded-[14px] bg-neutral-0 p-1.5 text-neutral-900 shadow-md focus-within:ring-[3px] focus-within:ring-[#32d59e] sm:mt-7 sm:max-w-[700px] sm:grid-cols-[1fr_150px_auto] sm:rounded-lg sm:p-2"
          >
            <label className="flex min-h-[46px] items-center gap-2.5 px-2 sm:pl-3">
              <Search size={22} className="shrink-0 text-neutral-500" aria-hidden="true" />
              <span className="sr-only">What do you need done?</span>
              <input
                type="text"
                list="home-services"
                enterKeyHint="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What do you need done?"
                className="h-full w-full min-w-0 bg-transparent placeholder:text-neutral-500 focus:outline-none"
              />
            </label>
            <datalist id="home-services">
              {cleaningServices.map(({ slug, name }) => (
                <option key={slug} value={name} />
              ))}
            </datalist>
            <label className="flex min-h-[46px] items-center gap-2.5 border-t border-hairline px-2 sm:border-l sm:border-t-0 sm:pl-3">
              <MapPin size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
              <span className="sr-only">ZIP code</span>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                onChange={(event) => setZip(event.target.value.replace(/\D/g, ""))}
                placeholder="ZIP code"
                className="h-full w-full min-w-0 bg-transparent placeholder:text-neutral-500 focus:outline-none"
              />
            </label>
            <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
              Find pros
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-small sm:mt-4 sm:gap-2">
            <span className="mr-1 hidden sm:inline">Popular</span>
            {POPULAR.map(({ slug, label }) => (
              <Link
                key={slug}
                to={`/request?service=${slug}`}
                className="inline-flex min-h-[36px] items-center rounded-full border border-neutral-0/35 bg-neutral-0/10 px-3.5 text-[13px] hover:bg-neutral-0/20"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TrustStrip />

      <section className="pb-section-md pt-[46px] sm:pt-[62px]">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-eyebrow uppercase text-brand-700">Cleaning services</p>
              <h2 className="mt-3 text-h2">What needs cleaning?</h2>
            </div>
            <Link
              to="/categories/cleaning"
              className="inline-flex min-h-[44px] items-center gap-2.5 text-small font-bold text-brand-700 hover:underline sm:text-[15px]"
            >
              View all {cleaningServices.length} services
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:mt-8 sm:gap-6 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#e9f7f1] py-[42px] sm:py-[74px]">
        <Container>
          <h2 className="text-h2">How Neatlyfy works</h2>
          <ol className="mt-6 grid gap-7 sm:mt-10 sm:grid-cols-3 sm:gap-[5%] lg:gap-[7%]">
            {HOW_IT_WORKS.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <div className="flex items-center justify-between border-b border-[#bbd8cc] pb-2.5 sm:pb-4">
                  <Icon className="h-[26px] w-[26px] text-brand-700 sm:h-[34px] sm:w-[34px]" aria-hidden="true" />
                  <span className="text-[28px] font-bold leading-normal tracking-[-0.06em] text-[#4a7a6b] sm:text-[36px]" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3.5 text-h3 sm:mt-[22px]">{title}</h3>
                <p className="mt-2.5 text-[#405c51]">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ProStrip pros={pros.slice(0, 4)} title="Meet Miami’s cleaning pros" />

      <CtaBanner title="Are you a cleaning pro?" text="Set your service area and weekly budget. No monthly fee.">
        <Button as={Link} to="/become-a-pro" variant="accent">
          Become a pro
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </CtaBanner>
    </div>
  );
}
