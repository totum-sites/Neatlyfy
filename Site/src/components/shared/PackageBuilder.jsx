import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import Button from "./Button";
import { cleaningServices, serviceGroups } from "../../data/cleaningServices";
import { getCleaningServiceIcon } from "../../lib/icons";
import { formatPriceFrom } from "../../lib/format";

const TABS = [{ id: "all", label: `All services (${cleaningServices.length})` }, ...serviceGroups];

// Pick services, then carry them to /request. Starts empty: nothing goes into
// someone's package without them choosing it.
export default function PackageBuilder() {
  const [group, setGroup] = useState("all");
  const [picked, setPicked] = useState([]);

  const visible = cleaningServices.filter((s) => group === "all" || s.group === group);
  const selected = cleaningServices.filter((s) => picked.includes(s.slug));
  const requestUrl = `/request?service=${selected.map((s) => s.slug).join(",")}`;

  const toggle = (slug) =>
    setPicked((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-1 sm:mt-7 sm:gap-1.5" role="group" aria-label="Filter services">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={group === id}
            onClick={() => setGroup(id)}
            className={`min-h-[44px] rounded-[10px] px-2.5 text-[13px] font-bold tracking-[-0.012em] transition-colors duration-fast sm:px-4 sm:text-small ${
              group === id ? "bg-forest text-neutral-0" : "text-neutral-600 hover:bg-[#d5f9eb] hover:text-neutral-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_31%] lg:gap-9">
        <ul className="border-t border-hairline">
          {visible.map((service) => {
            const Icon = getCleaningServiceIcon(service.slug);
            const on = picked.includes(service.slug);
            return (
              <li key={service.slug} className="border-b border-hairline">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(service.slug)}
                  className={`grid w-full grid-cols-[36px_1fr_24px] items-center gap-x-3 px-1 py-4 text-left transition-colors duration-fast sm:flex sm:gap-4 sm:px-3 sm:py-[18px] ${
                    on ? "bg-[#f1fbf7]" : "hover:bg-neutral-25"
                  }`}
                >
                  <span className="row-span-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e6f7f0] text-brand-700 sm:h-[46px] sm:w-[46px]">
                    <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-body font-bold tracking-[-0.012em] sm:text-[17px]">{service.name}</span>
                    <span className="mt-0.5 block text-caption font-normal text-neutral-500 sm:text-small">
                      {service.short}
                    </span>
                  </span>
                  <span className="col-start-2 mt-1 whitespace-nowrap text-caption font-bold sm:ml-auto sm:mt-0 sm:text-small">
                    {formatPriceFrom(service.priceFrom, service.unit)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`col-start-3 row-span-2 row-start-1 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-sm border-emphasis ${
                      on ? "border-brand-700 bg-brand-700 text-neutral-0" : "border-[#82928b] bg-neutral-0"
                    }`}
                  >
                    {on && <Check size={15} />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <aside
          aria-label="Your package"
          className="rounded-[18px] border border-hairline bg-neutral-25 p-6 lg:sticky lg:top-[calc(84px+24px)] lg:max-h-[calc(100dvh-132px)] lg:overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-[21px] font-bold leading-tight tracking-[-0.032em]">Your package</h3>
            <span className="rounded-sm bg-[#d9faee] px-2.5 py-1 text-body font-bold leading-tight text-brand-700" aria-live="polite">
              {selected.length}
              <span className="sr-only"> selected</span>
            </span>
          </div>
          {selected.length === 0 ? (
            <p className="mt-4 text-neutral-500">Select services to add them here.</p>
          ) : (
            <ul className="mt-3">
              {selected.map((service) => (
                <li key={service.slug} className="border-b border-hairline">
                  <button
                    type="button"
                    aria-label={`Remove ${service.name}`}
                    onClick={() => toggle(service.slug)}
                    className="flex min-h-[46px] w-full items-center justify-between gap-3 text-left text-[15px] font-bold tracking-[-0.012em] hover:text-brand-700"
                  >
                    {service.name}
                    <X size={16} className="shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {selected.length > 0 ? (
            <Button as={Link} to={requestUrl} variant="accent" className="mt-[18px] w-full">
              Request a quote
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          ) : (
            <Button disabled className="mt-[18px] w-full">
              Request a quote
            </Button>
          )}
          <p className="mt-3.5 flex items-center gap-1.5 text-caption font-normal text-neutral-500">
            <ShieldCheck size={17} className="shrink-0" aria-hidden="true" />
            Free to request. No commitment.
          </p>
        </aside>
      </div>

      {/* The basket sits below 14 rows on phones, so the action follows the thumb. */}
      {selected.length > 0 && (
        <div className="sticky bottom-0 z-10 -mx-gutter mt-4 border-t border-hairline bg-neutral-0/95 px-gutter py-3 pl-[84px] backdrop-blur md:pl-gutter lg:hidden">
          <Button as={Link} to={requestUrl} variant="accent" className="w-full">
            Request a quote ({selected.length})
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </div>
      )}
    </>
  );
}
