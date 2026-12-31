import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Info,
  UserPlus,
  Inbox,
  ThumbsUp,
  DollarSign,
  ShieldCheck,
  CalendarClock,
  Users,
} from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import { categories } from "../data/categories";
import { market } from "../data/market";
import Photo from "../components/shared/Photo";
import Seo from "../components/shared/Seo";
import { sprayPhoto } from "../lib/photos";

// $0-to-join and the 48h verification SLA are real (spec/seed-data.json
// `socialProof.verificationSla`). "5 max quotes per job" is the platform's
// structural quoteCap (spec/seed-data.json `market.quoteCap`) — a real rule,
// not a results metric, so it's safe to publish. A weekly-leads number is
// intentionally absent: CI-01 blocks it until real usage data exists (see
// composition-map.md "6 · Become a pro" delta table).
const STATS = [
  { value: "$0", label: "to join", note: "No subscription, no monthly fee." },
  { value: `${market.quoteCap}`, label: "max quotes per job", note: "We cap it so you're never buried in leads." },
  { value: "48h", label: "to get verified", note: "Background check and license review." },
];

const BENEFITS = [
  {
    Icon: DollarSign,
    title: "Only pay for leads you choose to answer",
    text: "Browse every job that matches your trade and area. Skip what doesn't fit. You're never charged for those.",
  },
  {
    Icon: ShieldCheck,
    title: "Trust that's already built",
    text: "Every pro is background checked before their first job, so customers say yes faster.",
  },
  {
    Icon: CalendarClock,
    title: "Work on your schedule",
    text: "Set the trades and neighborhoods you cover. Pause anytime: no contract, no penalty.",
  },
  {
    Icon: Users,
    title: "Build a real reputation",
    text: "Reviews stay attached to your profile, job after job, so repeat work gets easier over time.",
  },
];

const HOW_IT_WORKS = [
  { Icon: UserPlus, step: "1", title: "Create your profile", text: "Add your trades, service area, and a few photos of past work." },
  { Icon: Inbox, step: "2", title: "Get matched with local jobs", text: "We send you requests that fit your trade the moment customers post them." },
  { Icon: ThumbsUp, step: "3", title: "Choose which leads to answer", text: "Review the job, then decide. You only spend credit on the ones you want." },
];

const INITIAL_FORM = { name: "", category: "cleaning", area: "", years: "", email: "", phone: "" };

// The confirmation is much shorter than the form it replaces, so on a phone it
// would land above the viewport and the "nothing was sent" notice would be missed.
function scrollToConfirmation(element) {
  element?.scrollIntoView({ block: "center" });
}

// /become-a-pro — composition-map.md "6 · Become a pro". Uses the
// transparent Navbar variant declared in Layout.jsx. No backend: the
// application form ends in an honest inline confirmation, nothing is sent
// anywhere.
export default function BecomeAPro() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const valid = form.name.trim().length > 1 && Boolean(form.category) && Boolean(form.area);

  function handleSubmit(event) {
    event.preventDefault();
    if (!valid) return;
    setSubmitted(true);
  }

  return (
    <div>
      <Seo
        title="Become a pro"
        description="How Neatlyfy plans to work for service pros in Miami: $0 to join, and you pay only for leads you choose to answer. Prototype, applications aren't sent."
        path="/become-a-pro"
      />

      {/* Hero. Grayscale photo so the pro side reads apart from the customer side,
          with brand green as the only accent. */}
      <section className="relative flex min-h-[520px] items-end overflow-hidden py-section-md md:min-h-[68vh]">
        <Photo
          photo={sprayPhoto}
          sizes="(max-width: 639px) 230vw, 100vw"
          priority
          alt="A cleaning professional spraying solution on a wood surface"
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-scrim md:hidden" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-scrim-side md:block" aria-hidden="true" />

        <Container className="relative z-10">
          <div className="max-w-[560px]">
            <p className="font-mono text-eyebrow uppercase text-neutral-500">For pros</p>
            <h1 className="mt-3 text-display text-neutral-0">Stop chasing work. Let it come to you.</h1>
            <p className="mt-4 max-w-prose68 text-bodyLarge text-neutral-0/85">
              Set your trades and your service area. Only pay for the leads you choose to answer.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button as="a" href="#apply" size="lg" className="w-full sm:w-auto">
                Create your profile
              </Button>
              <a href="#pricing" className="text-body font-semibold text-neutral-0 underline-offset-4 hover:underline">
                See how pricing works
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* StatBand */}
      <section className="bg-neutral-0 py-section-md">
        <Container className="grid gap-6 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((stat) => (
            <div key={stat.label} className="pt-6 first:pt-0 sm:px-6 sm:pt-0">
              <p className="flex items-baseline gap-2">
                <span className="text-h2 text-neutral-900">{stat.value}</span>
                <span className="text-body text-neutral-700">{stat.label}</span>
              </p>
              <p className="mt-1 text-small text-neutral-500">{stat.note}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Benefits */}
      <section className="border-t border-hairline py-section-md">
        <Container>
          <h2 className="text-h2 text-neutral-900">Why pros choose Neatlyfy.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ Icon, title, text }) => (
              <Card key={title} className="flex flex-col gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <Icon size={20} />
                </div>
                <h3 className="text-h4 text-neutral-900">{title}</h3>
                <p className="text-body text-neutral-700">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-section-md">
        <Container>
          <h2 className="text-h2 text-neutral-900">How it works.</h2>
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

      {/* Pricing honesty section — copy sourced verbatim from
          spec/seed-data.json `leadPricing.approvedCopy`, replacing the
          rejected "a credit costs less than a coffee" line per
          composition-map.md's delta table. */}
      <section id="pricing" className="bg-neutral-900 py-section-md">
        <Container className="max-w-3xl">
          <p className="font-mono text-eyebrow uppercase text-muted-inverse">How pricing works</p>
          <h2 className="mt-2 text-h2 text-neutral-0">Straight pricing, no surprise line items.</h2>
          <p className="mt-4 text-bodyLarge text-neutral-0/85">
            Most jobs cost between $8 and $30 to answer, depending on the trade. If the customer picks someone else,
            that money is gone. That&apos;s the honest version, and we&apos;d rather you know it now.
          </p>
          <p className="mt-4 text-body text-neutral-0/70">
            Credit is prepaid in your account and doesn&apos;t carry a subscription. Buy what you need, when you
            need it.
          </p>
        </Container>
      </section>

      {/* Application form */}
      <section id="apply" className="py-section-lg">
        <Container className="max-w-xl">
          {submitted ? (
            <div ref={scrollToConfirmation} className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Info size={32} />
              </div>
              <h2 className="mt-6 text-h2 text-neutral-900">Thanks for trying it, {form.name.split(" ")[0]}.</h2>
              <p className="mt-3 max-w-prose68 text-body text-neutral-700">
                This is a prototype, so your application wasn&apos;t sent or saved. No one will review it and no
                background check will run.
              </p>
              <Button as={Link} to="/" variant="outline" className="mt-6">
                Back to home
              </Button>
            </div>
          ) : (
            <>
              <h2 className="text-h2 text-neutral-900">Create your profile.</h2>
              <p className="mt-2 text-body text-neutral-700">Takes about two minutes. No payment required to apply.</p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="pro-name" className="text-small font-medium text-neutral-700">
                    Full name
                  </label>
                  <input
                    id="pro-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                    placeholder="Jane Rivera"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label htmlFor="pro-category" className="text-small font-medium text-neutral-700">
                    What&apos;s your trade?
                  </label>
                  <select
                    id="pro-category"
                    required
                    value={form.category}
                    onChange={(event) => update({ category: event.target.value })}
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                        {c.status === "soon" ? " (opening soon)" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pro-area" className="text-small font-medium text-neutral-700">
                    Service area
                  </label>
                  <select
                    id="pro-area"
                    required
                    value={form.area}
                    onChange={(event) => update({ area: event.target.value })}
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  >
                    <option value="">Select a neighborhood</option>
                    {market.neighborhoods.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="pro-years" className="text-small font-medium text-neutral-700">
                    Years of experience <span className="text-neutral-500">(optional)</span>
                  </label>
                  <input
                    id="pro-years"
                    type="number"
                    min="0"
                    max="60"
                    value={form.years}
                    onChange={(event) => update({ years: event.target.value })}
                    placeholder="5"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label htmlFor="pro-email" className="text-small font-medium text-neutral-700">
                    Email <span className="text-neutral-500">(optional)</span>
                  </label>
                  <input
                    id="pro-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => update({ email: event.target.value })}
                    placeholder="jane@example.com"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label htmlFor="pro-phone" className="text-small font-medium text-neutral-700">
                    Phone number <span className="text-danger">*</span>
                  </label>
                  <input
                    id="pro-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(event) => update({ phone: event.target.value })}
                    placeholder="+1 (305) 000-0000"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <Button type="submit" size="lg" disabled={!valid} className="w-full">
                  Submit application
                </Button>
              </form>
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
