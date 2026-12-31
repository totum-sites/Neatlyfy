import { Link } from "react-router-dom";
import { ArrowRight, Lightbulb } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import CategoryHero from "../components/shared/CategoryHero";
import CtaBanner from "../components/shared/CtaBanner";
import ProStrip from "../components/shared/ProStrip";
import Seo from "../components/shared/Seo";
import TrustStrip from "../components/shared/TrustStrip";
import { cleaningServices } from "../data/cleaningServices";
import { market } from "../data/market";
import { pros } from "../data/pros";
import { formatPriceFrom } from "../lib/format";
import { getCleaningServiceIcon } from "../lib/icons";
import { servicePhotos } from "../lib/photos";

const CRUMBS = [
  { to: "/", label: "Home" },
  { to: "/categories/cleaning", label: "Cleaning" },
];

// /categories/cleaning/<area>. Says only what data/areas.js can back up: no job
// counts, no "top 10", no local ratings. Not in sitemap.xml while the pros are
// sample data.
export default function CleaningArea({ area }) {
  const services = area.services.map((slug) => cleaningServices.find((s) => s.slug === slug));
  const localPros = pros.filter((pro) => pro.city === area.name);
  // The city only: any ZIP picked here would be wrong for most of the city.
  const requestUrl = `/request?city=${area.slug}`;

  return (
    <div>
      <Seo
        title={`House cleaning in ${area.name}, ${market.state}`}
        description={`Cleaning in ${area.name}, matched to the right local pro: ${services.map((s) => s.name.toLowerCase()).join(", ")}. ${area.homes}`}
        path={`/categories/cleaning/${area.slug}`}
      />

      <CategoryHero
        crumbs={CRUMBS}
        current={area.name}
        title={`Cleaning in ${area.name}`}
        text={`${area.homes} Tell us the job and we match you with a local pro.`}
        photo={servicePhotos[area.services.find((slug) => servicePhotos[slug])]}
        alt=""
      >
        <Button as={Link} to={requestUrl}>
          Get a quote in {area.name}
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </CategoryHero>

      <TrustStrip />

      <section className="py-section-md">
        <Container className="grid gap-8 lg:grid-cols-[1fr_31%] lg:gap-9">
          <div>
            <h2 className="text-h2">Where to start in {area.name}</h2>
            <ul className="mt-6 border-t border-hairline">
              {services.map((service) => {
                const Icon = getCleaningServiceIcon(service.slug);
                return (
                  <li key={service.slug} className="border-b border-hairline">
                    <Link
                      to={`${requestUrl}&service=${service.slug}`}
                      className="flex items-center gap-4 px-1 py-4 hover:bg-neutral-25 sm:px-3"
                    >
                      <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-md bg-[#e6f7f0] text-brand-700">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold tracking-[-0.012em]">{service.name}</span>
                        <span className="mt-0.5 block text-small text-neutral-500">{service.short}</span>
                        <span className="mt-0.5 block text-small font-bold">
                          {formatPriceFrom(service.priceFrom, service.unit)}
                        </span>
                      </span>
                      <ArrowRight size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/categories/cleaning"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-bold text-brand-700 hover:underline"
            >
              See all {cleaningServices.length} services
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <aside className="h-fit rounded-[18px] bg-brand-50 p-6">
            <Lightbulb size={24} className="text-brand-700" aria-hidden="true" />
            <h2 className="mt-3 text-h4">Before you ask for a quote</h2>
            <p className="mt-2 text-[#315045]">{area.tip}</p>
            <p className="mt-4 border-t border-[#c4dfd6] pt-4 text-small text-[#315045]">
              Main ZIP codes: {area.zips.join(", ")}
            </p>
          </aside>
        </Container>
      </section>

      {localPros.length > 0 && (
        <ProStrip
          pros={localPros}
          title={`${localPros.length === 1 ? "A cleaning pro" : "Cleaning pros"} in ${area.name}`}
          divider
        />
      )}

      <CtaBanner title={`Need a hand in ${area.name}?`} text="It is free to ask, and you see the price before you say yes.">
        <Button as={Link} to={requestUrl} variant="accent">
          Post a job
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </CtaBanner>
    </div>
  );
}
