import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";

const NAV_LINKS = [
  { to: "/categories", label: "Categories" },
  { to: "/become-a-pro", label: "Become a pro" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/pro", label: "Dashboard", highlight: true },
];

// `transparent` is used on hero pages (e.g. /become-a-pro) where the navbar
// floats over a photo instead of sitting on a solid bar. Language toggle is
// visual only for now — copy stays 100% EN until real i18n lands (see
// NEATLYFY-AUTOLOOP-PROMPT.md defaults).
export default function Navbar({ transparent = false }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  const logoSrc = transparent ? "/brand/neatlyfy-logo-inverse.svg" : "/brand/neatlyfy-logo.svg";
  const headerClasses = transparent
    ? "absolute inset-x-0 top-0 z-sticky bg-transparent"
    : "sticky top-0 z-sticky border-b border-neutral-200 bg-neutral-0";
  const linkClasses = ({ isActive }) =>
    `text-body font-medium transition-colors duration-instant ${
      transparent
        ? isActive
          ? "text-neutral-0"
          : "text-neutral-0/85 hover:text-neutral-0"
        : isActive
          ? "text-neutral-900"
          : "text-neutral-700 hover:text-neutral-900"
    }`;
  // Dashboard is the only nav link that points at the (auth-free) ERP demo,
  // so it gets a distinct teal treatment + "PRO" badge instead of blending
  // into the regular nav — same idea as the "Live now" tile badge elsewhere.
  const dashboardLinkClasses = ({ isActive }) =>
    `inline-flex items-center gap-1.5 text-body font-semibold transition-colors duration-instant ${
      transparent
        ? isActive
          ? "text-teal-200"
          : "text-teal-300 hover:text-teal-200"
        : isActive
          ? "text-teal-700"
          : "text-teal-600 hover:text-teal-700"
    }`;
  const dashboardBadge = (
    <span className="rounded-full bg-teal-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-900">
      Pro
    </span>
  );

  return (
    <header className={headerClasses}>
      <Container className="flex h-navbar-mobile items-center justify-between md:h-navbar">
        <Link to="/" aria-label="Neatlyfy home" className="shrink-0">
          <img src={logoSrc} alt="Neatlyfy" className="h-7 w-auto md:h-8" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) =>
            link.highlight ? (
              <NavLink key={link.to} to={link.to} className={dashboardLinkClasses}>
                {link.label}
                {dashboardBadge}
              </NavLink>
            ) : (
              <NavLink key={link.to} to={link.to} className={linkClasses}>
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang((l) => (l === "EN" ? "ES" : "EN"))}
            aria-label="Toggle language (visual only — translation not yet available)"
            className={`hidden rounded-sm px-2 py-1 text-caption sm:inline-flex ${
              transparent ? "text-neutral-0/80 hover:text-neutral-0" : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            <span className={lang === "EN" ? "font-semibold" : ""}>EN</span>
            <span className="mx-1">|</span>
            <span className={lang === "ES" ? "font-semibold" : ""}>ES</span>
          </button>

          <Button
            as={Link}
            to="/login"
            size="sm"
            variant={transparent ? "outline_inverse" : "outline"}
            className="hidden sm:inline-flex"
          >
            Sign in
          </Button>

          <Button
            as={Link}
            to="/request"
            size="sm"
            variant={transparent ? "outline_inverse" : "primary"}
            className="hidden sm:inline-flex"
          >
            Post a job
          </Button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`inline-flex h-tap w-tap items-center justify-center rounded-md md:hidden ${
              transparent ? "text-neutral-0" : "text-neutral-900"
            }`}
          >
            <Menu size={24} />
          </button>
        </div>
      </Container>

      {open && (
        <div className="fixed inset-0 z-modal md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-neutral-900/70"
          />
          <div className="absolute inset-y-0 right-0 flex h-full w-[82%] max-w-sm flex-col bg-neutral-0 p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <img src="/brand/neatlyfy-logo.svg" alt="Neatlyfy" className="h-7 w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-tap w-tap items-center justify-center text-neutral-900"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 rounded-md px-3 py-3 text-h4 hover:bg-neutral-50 ${
                    link.highlight ? "text-teal-700" : "text-neutral-900"
                  }`}
                >
                  {link.label}
                  {link.highlight && dashboardBadge}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <Button as={Link} to="/request" onClick={() => setOpen(false)} className="w-full">
                Post a job
              </Button>
              <Button as={Link} to="/login" variant="outline" onClick={() => setOpen(false)} className="w-full">
                Sign in
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
