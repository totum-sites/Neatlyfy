import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, MessageCircle } from "lucide-react";
import Seo from "../components/shared/Seo";
import Photo from "../components/shared/Photo";
import SmokeCanvas from "../components/ui/smoke-canvas";
import { loginPhoto } from "../lib/photos";
import { openTawkChat, subscribeTawk, isTawkLoading } from "../lib/tawk";

function HouseSparkle(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 11.5 10.5 4l3.2 3M5 9.5V20h11v-4.5M9 20v-4.5h3V20" />
      <path d="M18.5 6c.4 2.4 1.1 3.1 3.5 3.5-2.4.4-3.1 1.1-3.5 3.5-.4-2.4-1.1-3.1-3.5-3.5 2.4-.4 3.1-1.1 3.5-3.5Z" />
    </svg>
  );
}

// Demo mode only: no auth and no form, so there are no email or password fields
// here. Picking a card goes straight to the matching area.
const ROLES = [
  {
    to: "/pro",
    Icon: Briefcase,
    title: "I'm a Service Pro",
    description: "Manage your leads, orders and earnings.",
  },
  {
    to: "/client",
    Icon: HouseSparkle,
    title: "I'm a Customer",
    description: "Track your bookings and request new services.",
  },
];

const FOOTER_ACTION =
  "inline-flex min-h-tap items-center gap-2 text-small text-neutral-600 lg:text-bodyLarge transition-colors duration-fast hover:text-brand-700";

// /login: standalone screen, no navbar or footer (same pattern as /request).
// Split layout adapted from "Smoke Login" by Aakash Mehra on 21st.dev. On phones
// the left column dissolves (`contents`) so the photo can sit under the logo.
export default function Login() {
  const chatLoading = useSyncExternalStore(subscribeTawk, isTawkLoading);

  return (
    <main className="flex min-h-[calc(100dvh-37px)] flex-col gap-6 overflow-x-clip bg-neutral-0 p-6 font-['DM_Sans','Inter_Fallback',sans-serif] md:grid md:grid-cols-2 md:gap-0 md:p-0">
      <Seo title="Sign in" description="Sign in to your Neatlyfy account." path="/login" noindex />

      <div className="contents md:mx-auto md:flex md:w-full md:max-w-[640px] md:flex-col md:justify-between md:px-8 md:py-8 lg:px-10 lg:py-10">
        <Link to="/" className="order-1 inline-flex min-h-tap items-center self-start">
          <img src="/brand/neatlyfy-logo.svg" alt="Neatlyfy" width="129" height="32" className="h-8 w-auto md:h-10" />
        </Link>

        <div className="order-3 md:py-6">
          <h1 className="settle-in text-display font-extrabold tracking-[-0.045em] text-[#0a2a22] lg:text-[4.5rem] lg:leading-[1.05]">Welcome back</h1>
          <p className="settle-in mt-2 text-bodyLarge text-neutral-600 lg:mt-3 lg:text-[1.375rem]" style={{ "--settle": "580ms" }}>
            Choose your account type
          </p>

          <ul className="mt-6 grid gap-4 md:mt-10">
            {ROLES.map(({ to, Icon, title, description }, index) => (
              <li key={to} className="settle-in" style={{ "--settle": `${660 + index * 80}ms` }}>
                <Link
                  to={to}
                  className="group flex items-center gap-4 rounded-lg border border-neutral-300 p-4 transition-colors duration-fast hover:border-brand-700 hover:bg-brand-50/30 md:gap-6 md:p-5"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 md:h-[72px] md:w-[72px]">
                    <Icon className="h-7 w-7 md:h-9 md:w-9" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-h4 font-bold text-[#0a2a22] lg:text-2xl lg:font-bold">{title}</span>
                    <span className="mt-1 block text-small text-neutral-600 lg:text-[1.0625rem]">{description}</span>
                  </span>
                  <ArrowRight
                    size={22}
                    aria-hidden="true"
                    className="shrink-0 text-neutral-900 transition-transform duration-fast group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <p className="settle-in mt-4 text-body text-neutral-900 md:mt-6 lg:text-xl" style={{ "--settle": "820ms" }}>
            No account yet?{" "}
            <Link
              to="/request"
              className="inline-flex min-h-tap items-center gap-1 font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              Post your first job
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>

        <div className="order-4 mt-auto flex items-center justify-between md:mt-0">
          <Link to="/" className={FOOTER_ACTION}>
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <button
            type="button"
            onClick={openTawkChat}
            disabled={chatLoading}
            aria-busy={chatLoading}
            className={`${FOOTER_ACTION} disabled:cursor-wait`}
          >
            <MessageCircle size={18} aria-hidden="true" />
            {chatLoading ? "Opening chat" : "Help"}
          </button>
        </div>
      </div>

      <div className="relative order-2 h-[34svh] min-h-[220px] sm:h-[44svh] md:order-none md:m-6 md:h-auto md:min-h-0">
        {/* Loose sheets under the photo, from the original component. */}
        <div aria-hidden="true" className="absolute inset-0 hidden rotate-[-1.2deg] rounded-xl bg-brand-50 md:block" />
        <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#08271f]">
          <Photo
            photo={loginPhoto}
            sizes="(min-width: 900px) 50vw, calc(100vw - 48px)"
            alt="Smiling cleaner in a green polo and beige apron wiping a sunny window"
            priority
            className="h-full w-full object-cover object-[60%_14%] md:object-[60%_30%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08271f] via-[#08271f]/75 via-35% to-transparent"
          />
          <SmokeCanvas />
          <p className="absolute bottom-5 left-5 text-h2 font-extrabold tracking-[-0.045em] text-neutral-0 md:bottom-12 md:left-12 md:text-display md:font-extrabold">
            Find. Trust.{" "}
            <span className="relative inline-block">
              Hire.
              <svg
                viewBox="0 0 136 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-brand-400 md:-bottom-3 md:h-3.5"
              >
                <path d="M3 11C40 4 92 2 133 7" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
