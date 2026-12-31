import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import CategoryHero from "../components/shared/CategoryHero";
import PackageBuilder from "../components/shared/PackageBuilder";
import ProStrip from "../components/shared/ProStrip";
import Seo from "../components/shared/Seo";
import TrustStrip from "../components/shared/TrustStrip";
import { areas } from "../data/areas";
import { market } from "../data/market";
import { pros } from "../data/pros";
import { servicePhotos } from "../lib/photos";
import { SITE_URL } from "../lib/seo";

// Schema.org Service: describes the one live category (Cleaning), not an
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
  areaServed: market.cities.map((city) => ({ "@type": "City", name: `${city}, ${market.state}` })),
};

const CRUMBS = [
  { to: "/", label: "Home" },
  { to: "/categories", label: "Categories" },
];

// /categories/cleaning: the only active category in the MVP.
export default function CategoryDetail() {
  return (
    <div>
      <Seo
        title="Cleaning services in the Bay Area"
        description="14 cleaning services, from window washing to move-out cleans. Every pro is background checked before they ever see your address."
        path="/categories/cleaning"
      >
        <script type="application/ld+json">{JSON.stringify(SERVICE_JSON_LD)}</script>
      </Seo>

      <CategoryHero
        crumbs={CRUMBS}
        current="Cleaning"
        title="Cleaning services"
        text="From window washing to move-out cleans. Tell us the job and we match you with a background-checked pro in the Bay Area."
        photo={servicePhotos["residential-cleaning"]}
        alt="A bright, freshly cleaned living room"
      >
        <Button as={Link} to="/request">
          Post a cleaning job
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </CategoryHero>

      <TrustStrip />

      <section id="catalog" className="pb-section-md pt-[46px] sm:pt-[62px]">
        <Container>
          <p className="text-eyebrow uppercase text-brand-700">Service catalog</p>
          <h2 className="mt-3 text-h2">Build your cleaning package</h2>
          <p className="mt-3 text-neutral-500">Choose one or more services to request a quote.</p>
          <PackageBuilder />
        </Container>
      </section>

      <section>
        <Container>
          <div className="border-t border-hairline py-section-md">
            <h2 className="text-h2">Cleaning by city</h2>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/categories/cleaning/${area.slug}`}
                    className="flex min-h-[54px] items-center gap-3 rounded-md border border-hairline px-4 text-[15px] font-bold tracking-[-0.012em] transition-colors duration-fast hover:border-brand-700 hover:text-brand-700"
                  >
                    <MapPin size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ProStrip pros={pros.slice(0, 4)} title="Meet Bay Area cleaning pros" divider />
    </div>
  );
}
