import { toast } from "sonner";
import { Check, Star, TrendingUp, ShieldCheck, Eye, Headphones } from "lucide-react";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import ProNav from "../components/pro/ProNav";

// Benefits are grounded in the pay-per-lead model already established by
// spec/seed-data.json `leadPricing` / BecomeAPro.jsx — Premium discounts and
// re-ranks within that model, it does not replace it with a flat "unlimited
// leads" claim (which would contradict the "pros pay to quote" copy used
// site-wide).
const BENEFITS = [
  { icon: TrendingUp, title: "Priority placement", desc: "Show up higher in search results for your service area." },
  {
    icon: Star,
    title: "20% off every lead",
    desc: "Same pay-per-lead model, discounted credit price on every quote you answer.",
  },
  { icon: ShieldCheck, title: "Premium badge", desc: "A visible badge on your profile and in search results." },
  { icon: Eye, title: "See who viewed you", desc: "Know which customers looked at your profile before requesting a quote." },
  { icon: Headphones, title: "Priority support", desc: "Faster response times when you need help with an order or a lead." },
  {
    icon: Check,
    title: "Same request cap, better odds",
    desc: "Customers still get quotes from up to 5 pros. Premium is about being one of them, first.",
  },
];

const PLAN_FEATURES = [
  "Priority placement",
  "20% off lead credits",
  "Premium badge",
  "Profile view insights",
  "Priority support",
];

// No real checkout in this MVP (see NEATLYFY-AUTOLOOP-PROMPT.md scope — "sem
// checkout real"). The button is honest about that instead of pretending to
// start a payment flow.
function handleUpgradeClick() {
  toast.info("This is a preview. Checkout isn't wired up yet.");
}

export default function ProPremium() {
  return (
    <Container className="py-section-md">
      <p className="font-mono text-eyebrow uppercase text-neutral-500">Pro workspace</p>
      <h1 className="mt-3 text-h2 text-neutral-900">Premium</h1>
      <p className="mt-2 max-w-prose68 text-body text-neutral-600">
        Stand out in a market where every quote is a real cost. Premium doesn't change the pay-per-lead model. It
        changes how often you show up first.
      </p>

      <div className="mt-8">
        <ProNav />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-h3 text-neutral-900">What you get</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-h4 text-neutral-900">{title}</h3>
                  <p className="mt-1 text-small text-neutral-600">{desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="h-fit bg-neutral-900 text-neutral-0">
          <p className="font-mono text-eyebrow uppercase text-muted-inverse">Premium plan</p>
          <p className="mt-4 flex items-baseline gap-1">
            <span className="text-display text-neutral-0">$29</span>
            <span className="text-body text-neutral-300">/month</span>
          </p>
          <p className="mt-2 text-small text-muted-inverse">Cancel anytime. Lead credits are still billed per quote.</p>

          <ul className="mt-6 space-y-3 text-small text-neutral-200">
            {PLAN_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check size={16} className="shrink-0 text-brand-400" aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>

          <Button onClick={handleUpgradeClick} className="mt-6 w-full">
            Upgrade to Premium
          </Button>
          <p className="mt-3 text-caption text-muted-inverse">Pricing shown is illustrative for this preview.</p>
        </Card>
      </div>
    </Container>
  );
}
