import { Link, useNavigate } from "react-router-dom";
import { Briefcase, Sparkles, ArrowRight } from "lucide-react";
import Seo from "../components/shared/Seo";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";

// Demo-mode only per NEATLYFY-SPRINT2-PROMPT.md defaults: no auth, no form,
// no JWT/Supabase/cookie. Picking a card just navigates straight to the
// matching area — the point is to make /pro and /client discoverable, not to
// gate them.
const ROLES = [
  {
    key: "pro",
    Icon: Briefcase,
    title: "I'm a Service Pro",
    description: "Manage your leads, orders and earnings.",
    cta: "Enter as Pro",
    to: "/pro",
  },
  {
    key: "client",
    Icon: Sparkles,
    title: "I'm a Customer",
    description: "Track your bookings and request new services.",
    cta: "Enter as Client",
    to: "/client",
  },
];

// /login — standalone auth-style screen, no navbar/footer (same pattern as
// /request). Outside <Layout/> in App.jsx.
export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-25 px-6 py-12">
      <Seo title="Sign in" description="Sign in to your Neatlyfy account." path="/login" noindex />

      <Link to="/" className="mb-10">
        <img src="/brand/neatlyfy-logo.svg" alt="Neatlyfy" className="h-8 w-auto" />
      </Link>

      <div className="w-full max-w-2xl text-center">
        <h1 className="text-h2 text-neutral-900">Welcome back</h1>
        <p className="mt-2 text-body text-neutral-700">Choose your account type</p>
      </div>

      <div className="mt-10 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
        {ROLES.map(({ key, Icon, title, description, cta, to }) => (
          <Card key={key} className="flex flex-col items-start gap-4 text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-50 text-brand-700">
              <Icon size={22} />
            </div>
            <div>
              <h2 className="text-h4 text-neutral-900">{title}</h2>
              <p className="mt-1 text-small text-neutral-600">{description}</p>
            </div>
            <Button className="mt-auto w-full" onClick={() => navigate(to)}>
              {cta}
            </Button>
          </Card>
        ))}
      </div>

      <Link
        to="/request"
        className="mt-8 inline-flex items-center gap-1 text-small font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
      >
        No account yet? Post your first job
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
