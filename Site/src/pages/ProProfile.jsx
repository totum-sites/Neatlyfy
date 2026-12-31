import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, ShieldCheck, Timer, Wallet, MapPin, Calendar, Briefcase, MessageCircle } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { market } from "../data/market";
import { pros } from "../data/pros";
import { reviews } from "../data/reviews";
import { cleaningServices } from "../data/cleaningServices";
import { getCleaningServiceIcon } from "../lib/icons";
import { formatPriceFrom, formatDaysAgo } from "../lib/format";
import Photo from "../components/shared/Photo";
import Avatar from "../components/shared/Avatar";
import { sprayPhoto, kitchenPhoto, bathroomPhoto, bedroomPhoto } from "../lib/photos";

// Unsplash — all three content-verified for this phase (see AUTOLOOP_LOG.md
// Fase 3): a gloved hand mid-job for the cover strip, plus a kitchen,
// bathroom, and bedroom for "Recent work" — three distinct finished spaces,
// not three copies of the same photo. Captions describe the stock photo,
// they are not a claim about any specific pro's job history.
const RECENT_WORK = [
  {
    photo: kitchenPhoto,
    alt: "A bright, freshly cleaned kitchen",
    caption: "Kitchen deep clean",
  },
  {
    photo: bathroomPhoto,
    alt: "A bright, freshly cleaned bathroom with a glass shower",
    caption: "Bathroom refresh",
  },
  {
    photo: bedroomPhoto,
    alt: "A bright, freshly made bedroom",
    caption: "Bedroom clean",
  },
];

const TRUST_ROWS = [
  { Icon: ShieldCheck, label: "Background checked before their first job" },
  { Icon: Timer, label: "Verified within 48 hours of joining" },
  { Icon: Wallet, label: "Free to ask: you never pay to request a quote" },
];

// /pros/:id — composition-map.md "5 · Pro profile". Matches on numeric id
// OR slug so both /pros/1 and /pros/sofia-reyes resolve, same lookup pattern
// already used by the Fase 1 placeholder. An unknown id gets an honest
// "not found" state instead of a blank or crashed page.
export default function ProProfile() {
  const { id } = useParams();
  const pro = pros.find((p) => String(p.id) === id || p.slug === id);
  const [messageNotice, setMessageNotice] = useState(false);

  if (!pro) {
    return (
      <Container className="flex min-h-[50vh] flex-col items-center justify-center py-section-lg text-center">
        <Seo title="Pro not found" description="This address does not match a pro profile on Neatlyfy." noindex />
        <p className="text-eyebrow uppercase text-brand-700">404</p>
        <h1 className="mt-3 text-h2 text-neutral-900">Pro not found</h1>
        <p className="mt-3 max-w-prose68 text-body text-neutral-700">
          We couldn&apos;t find a pro at &ldquo;{id}&rdquo;. They may have moved, or the link might be off.
        </p>
        <Button as={Link} to="/pros" className="mt-6">
          Browse all pros
        </Button>
      </Container>
    );
  }

  const proReviews = reviews.filter((r) => r.proId === pro.id);
  const firstName = pro.name.split(" ")[0];

  return (
    <div>
      <Seo
        title={`${pro.name}, sample profile`}
        description={`A sample profile in the Neatlyfy prototype. ${pro.name} is fictional and shows what a pro page looks like.`}
        path={`/pros/${pro.slug}`}
      />

      {/* CoverStrip */}
      <div className="relative h-[140px] overflow-hidden md:h-[22vh] md:min-h-[220px]">
        <Photo
          photo={sprayPhoto}
          sizes="100vw"
          priority
          alt=""
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-neutral-900/25" aria-hidden="true" />
      </div>

      {/* IdentityBar — floating card over the cover, per composition-map.md */}
      <Container>
        <Card className="relative -mt-16 flex flex-col items-center gap-4 text-center shadow-md sm:-mt-12 sm:flex-row sm:text-left">
          <Avatar pro={pro} className="h-avatarLg w-avatarLg border-4 border-neutral-0 text-[49px]" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h1 className="text-h2 text-neutral-900">{pro.name}</h1>
              {pro.credentials.includes("background_checked") && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-caption font-medium text-brand-700">
                  <ShieldCheck size={13} />
                  Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-body text-neutral-600">
              {pro.business} · {pro.city}, {market.state}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 divide-x divide-hairline text-small text-neutral-700 sm:justify-start">
              <span className="flex items-center gap-1 pl-0">
                <Star size={14} className="fill-star text-star" />
                <span className="font-semibold">{pro.rating.toFixed(1)}</span>
                <span className="text-neutral-500">({pro.reviewCount} reviews)</span>
              </span>
              <span className="pl-4">{pro.jobsDone} jobs done</span>
              <span className="pl-4">Pro since {pro.memberSince}</span>
            </div>
          </div>
        </Card>
      </Container>

      <section className="py-section-md">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <section>
              <h2 className="text-h3 text-neutral-900">About</h2>
              <p className="mt-3 max-w-prose68 text-body text-neutral-700">{pro.bio}</p>
            </section>

            <section className="mt-10">
              <h2 className="text-h3 text-neutral-900">What I do</h2>
              <div className="mt-4 divide-y divide-hairline border-y border-hairline">
                {pro.services.map((slug) => {
                  const service = cleaningServices.find((s) => s.slug === slug);
                  if (!service) return null;
                  const Icon = getCleaningServiceIcon(slug);
                  return (
                    <div key={slug} className="flex items-center justify-between gap-4 py-4">
                      <span className="flex items-center gap-3">
                        <Icon size={18} className="shrink-0 text-brand-700" />
                        <span className="text-body text-neutral-900">{service.name}</span>
                      </span>
                      <span className="shrink-0 text-small font-semibold text-neutral-700">
                        {formatPriceFrom(service.priceFrom, service.unit)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-h3 text-neutral-900">Recent work</h2>
              <div tabIndex={0} role="group" aria-label="Recent work photos" className="scroll-row mt-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible">
                {RECENT_WORK.map((item) => (
                  <div key={item.caption} className="w-[70%] shrink-0 sm:w-auto">
                    <Photo
                      photo={item.photo}
                      sizes="(min-width: 640px) 220px, 70vw"
                      alt={item.alt}
                      className="h-40 w-full rounded-lg object-cover"
                    />
                    <p className="mt-2 text-caption text-neutral-500">{item.caption}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-10 space-y-3">
              {TRUST_ROWS.map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-body text-neutral-700">
                  <Icon size={18} className="shrink-0 text-brand-700" />
                  {label}
                </div>
              ))}
            </section>

            <section className="mt-10">
              <div className="flex items-center justify-between">
                <h2 className="text-h3 text-neutral-900">Reviews</h2>
                <span className="text-small text-neutral-500">
                  {proReviews.length} of {pro.reviewCount}
                </span>
              </div>

              {proReviews.length === 0 ? (
                <p className="mt-4 text-body text-neutral-600">No written reviews yet. Check back soon.</p>
              ) : (
                <div className="mt-4 space-y-6">
                  {proReviews.map((review) => (
                    <div key={review.id} className="border-b border-hairline pb-6 last:border-0">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-caption font-semibold text-brand-700">
                          {review.initials}
                        </span>
                        <div>
                          <p className="text-body font-medium text-neutral-900">{review.author}</p>
                          <p className="text-caption text-neutral-500">{formatDaysAgo(review.daysAgo)}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < review.stars ? "fill-star text-star" : "text-neutral-300"}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-3 text-body text-neutral-700">{review.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* StickyPanel */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-[108px]">
              <Card>
                <p className="text-eyebrow uppercase text-brand-700">Free to ask</p>
                <h2 className="mt-2 text-h4 text-neutral-900">Want {firstName} for the job?</h2>
                <p className="mt-2 text-small text-neutral-600">Tell us about it and we&apos;ll check with {firstName} first.</p>

                <Button as={Link} to={`/request?pro=${pro.slug}`} className="mt-5 w-full">
                  Request a quote
                </Button>
                <Button variant="outline" className="mt-3 w-full" onClick={() => setMessageNotice(true)}>
                  <MessageCircle size={16} />
                  Message
                </Button>
                {messageNotice && (
                  <p className="mt-3 rounded-lg bg-brand-50 p-3 text-small text-brand-700">
                    Messaging opens once you have an active request with {firstName}.
                  </p>
                )}

                <div className="mt-5 space-y-2 border-t border-hairline pt-5 text-small text-neutral-600">
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="shrink-0" />
                    Serves {pro.city} and nearby
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase size={14} className="shrink-0" />
                    {pro.jobsDone} jobs completed
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar size={14} className="shrink-0" />
                    On Neatlyfy since {pro.memberSince}
                  </p>
                </div>
              </Card>
            </div>
          </aside>
        </Container>
      </section>
    </div>
  );
}
