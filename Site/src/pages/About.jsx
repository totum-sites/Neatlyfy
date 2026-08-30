import { Link } from "react-router-dom";
import {
  ClipboardList,
  Users,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Wallet,
  MapPin,
  Handshake,
  Timer,
} from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import { market } from "../data/market";

// Unsplash, keyword "residential cleaner" — already validated for the Home
// hero (see AUTOLOOP_LOG.md Fase 2). Reused here rather than guessing a new
// photo id, per NEATLYFY-AUTOLOOP-PROMPT.md's instruction to reuse validated
// assets from earlier phases.
const HERO_IMAGE = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80";

const HOW_IT_WORKS = [
  { Icon: ClipboardList, step: "1", title: "Tell us the job", text: "Pick a category, add a few details about what you need done and when." },
  { Icon: Users, step: "2", title: "We match local pros", text: "Up to five background-checked pros in your area can send you a quote." },
  { Icon: MessageSquare, step: "3", title: "Compare and choose", text: "Read profiles, reviews, and pricing side by side. No pressure, no obligation." },
  { Icon: CheckCircle2, step: "4", title: "Get it done", text: "Book the pro who fits. You only ever pay them, never Neatlyfy." },
];

const VALUES = [
  {
    Icon: ShieldCheck,
    title: "Trust, checked up front",
    text: "Every pro on Neatlyfy passes a background check before they can see a single job.",
  },
  {
    Icon: Wallet,
    title: "Straight pricing",
    text: "Customers never pay to ask for a quote. Pros see exactly what a lead costs before they answer it.",
  },
  {
    Icon: MapPin,
    title: "Local first",
    text: `We're starting in ${market.city}, ${market.state}, one neighborhood at a time, instead of spreading thin nationwide.`,
  },
  {
    Icon: Handshake,
    title: "Fair to both sides",
    text: "A quote cap keeps pros from getting buried in leads, so they can actually respond to the ones they take.",
  },
];

// Real, publishable numbers only — see spec/seed-data.json `socialProof`
// (CI-01: any aggregate without a real value is blocked and must not
// render). `verificationSla` and `market.quoteCap` are structural facts
// about how the platform works, not results metrics, so they're safe to
// show even before Neatlyfy has real usage data.
const HONEST_FACTS = [
  { value: "48h", label: "to verify a pro", note: "Background check and license review before anyone goes live." },
  { value: `${market.quoteCap}`, label: "max quotes per job", note: "So pros can actually reply instead of drowning in leads." },
  { value: "$0", label: "cost to ask for a quote", note: "Customers never pay to post a job or compare pros." },
];

// /about — composition-map.md doesn't design this screen; built from the
// PRD's "Company" nav entry per NEATLYFY-AUTOLOOP-PROMPT.md Fase 4 scope.
// No fabricated company history or headcount — Neatlyfy doesn't have either
// yet, so the copy stays honest about being early ("we're building").
export default function About() {
  return (
    <div>
      <Seo
        title="About Neatlyfy"
        description="We're building Neatlyfy to make hiring trusted service pros simple — background-checked pros, capped quotes, and no cost to ask."
        path="/about"
        image={HERO_IMAGE}
      />

      {/* Hero */}
      <section className="relative flex min-h-[360px] items-end overflow-hidden py-section-sm md:min-h-[440px]">
        <img
          src={HERO_IMAGE}
          alt="A cleaning professional wiping down a window"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-scrim" aria-hidden="true" />

        <Container className="relative z-10">
          <p className="text-eyebrow uppercase tracking-widest text-teal-400">About Neatlyfy</p>
          <h1 className="mt-3 max-w-[720px] text-display text-neutral-0">
            We&apos;re building Neatlyfy to make hiring trusted service pros simple.
          </h1>
          <p className="mt-4 max-w-prose68 text-bodyLarge text-neutral-0/[.88]">
            Find a pro, not a headache — for the person posting the job, and for the pro answering it.
          </p>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-section-md">
        <Container className="max-w-3xl">
          <p className="text-eyebrow uppercase tracking-widest text-teal-700">Why we started</p>
          <h2 className="mt-2 text-h2 text-neutral-900">Hiring help shouldn&apos;t feel like a gamble.</h2>
          <div className="mt-5 space-y-4 text-body text-neutral-700">
            <p>
              Most people find a cleaner, a plumber, or a handyman the same way they always have: a name passed
              along by a neighbor, a random listing with no way to check the work, or a group chat asking if anyone
              knows a guy. It works, eventually — but there&apos;s no way to compare, no way to verify, and no way
              to know what a fair price actually looks like.
            </p>
            <p>
              Neatlyfy exists to fix that. We background check every pro before they can quote a job, we cap how
              many pros can respond to any one request so nobody gets buried, and we never charge the person posting
              the job. It&apos;s early — we&apos;re a small, Miami-based platform, not a national brand yet — but the
              rules above are built into the product from day one, not bolted on later.
            </p>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-neutral-50 py-section-md">
        <Container>
          <p className="text-eyebrow uppercase tracking-widest text-teal-700">How the platform works</p>
          <h2 className="mt-2 text-h2 text-neutral-900">From job to done in four steps.</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map(({ Icon, step, title, text }) => (
              <div key={step}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <Icon size={22} />
                </div>
                <p className="mt-4 text-eyebrow uppercase tracking-widest text-teal-700">Step {step}</p>
                <h3 className="mt-1 text-h4 text-neutral-900">{title}</h3>
                <p className="mt-2 text-body text-neutral-700">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-section-md">
        <Container>
          <p className="text-eyebrow uppercase tracking-widest text-teal-700">What we hold to</p>
          <h2 className="mt-2 text-h2 text-neutral-900">The rules we build the product around.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {VALUES.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-lg border border-neutral-200 bg-neutral-0 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-teal-50 text-teal-700">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-h4 text-neutral-900">{title}</h3>
                  <p className="mt-1 text-body text-neutral-700">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Honest facts band — real values only, see comment above HONEST_FACTS */}
      <section className="bg-neutral-900 py-section-md">
        <Container>
          <div className="flex items-center gap-2 text-teal-400">
            <Timer size={18} />
            <p className="text-eyebrow uppercase tracking-widest">Real numbers, not projections</p>
          </div>
          <div className="mt-6 grid gap-6 divide-y divide-neutral-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HONEST_FACTS.map((fact) => (
              <div key={fact.label} className="pt-6 first:pt-0 sm:px-6 sm:pt-0">
                <p className="flex items-baseline gap-2">
                  <span className="text-h2 text-neutral-0">{fact.value}</span>
                  <span className="text-body text-neutral-0/80">{fact.label}</span>
                </p>
                <p className="mt-1 text-small text-neutral-400">{fact.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-prose68 text-small text-neutral-400">
            We&apos;re not publishing a pro count, a rating average, or a testimonial wall yet — we don&apos;t have
            real ones. What&apos;s above is real: it&apos;s how the rules of the platform work, not a result we&apos;re
            claiming.
          </p>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-section-lg">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl text-h2 text-neutral-900">Ready to get started?</h2>
          <p className="max-w-prose68 text-body text-neutral-700">
            Post a job if you need something done, or apply as a pro if you do the work.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/request" size="lg" className="w-full sm:w-auto">
              Post a job
            </Button>
            <Button as={Link} to="/become-a-pro" variant="outline" size="lg" className="w-full sm:w-auto">
              Become a pro
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
