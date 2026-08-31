import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import { DropdownNavigation } from "../ui/dropdown-navigation";
import { NAV_ITEMS, MOBILE_NAV_SECTIONS } from "../../data/navMenu";

// `transparent` is used on hero pages (e.g. /become-a-pro) where the navbar
// floats over a photo instead of sitting on a solid bar. Language toggle is
// visual only for now — copy stays 100% EN until real i18n lands (see
// NEATLYFY-AUTOLOOP-PROMPT.md defaults).
//
// Desktop nav is a hover/focus mega-menu (components/ui/dropdown-navigation).
// "Dashboard" is no longer a top-level link: it's the first entry under
// "For pros", which keeps the ERP one hover away without giving the pro-side
// area a permanent slot in a customer-facing nav. The footer still links it
// directly.
export default function Navbar({ transparent = false }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  const logoSrc = transparent ? "/brand/neatlyfy-logo-inverse.svg" : "/brand/neatlyfy-logo.svg";
  const headerClasses = transparent
    ? "absolute inset-x-0 top-0 z-sticky bg-transparent"
    : "sticky top-0 z-sticky border-b border-neutral-200 bg-neutral-0";

  return (
    <header className={headerClasses}>
      <Container className="flex h-navbar-mobile items-center justify-between md:h-navbar">
        <Link to="/" aria-label="Neatlyfy home" className="shrink-0">
          <img src={logoSrc} alt="Neatlyfy" className="h-7 w-auto md:h-8" />
        </Link>

        <div className="hidden md:block">
          <DropdownNavigation navItems={NAV_ITEMS} transparent={transparent} />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang((l) => (l === "EN" ? "ES" : "EN"))}
            aria-label="Toggle language (visual only, translation not yet available)"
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
          <div className="absolute inset-y-0 right-0 flex h-full w-[82%] max-w-sm flex-col overflow-y-auto bg-neutral-0 p-6 shadow-lg">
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

            <div className="mt-8 flex flex-col gap-6">
              {MOBILE_NAV_SECTIONS.map((section, i) => (
                <div key={section.title || `section-${i}`}>
                  {section.title && (
                    <p className="px-3 pb-2 text-caption uppercase tracking-widest text-neutral-500">
                      {section.title}
                    </p>
                  )}
                  <nav className="flex flex-col gap-1">
                    {section.items.map((item) => (
                      <NavLink
                        key={item.link}
                        to={item.link}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-md px-3 py-3 text-h4 text-neutral-900 hover:bg-neutral-50"
                      >
                        {item.label}
                        {item.badge && (
                          <span className="rounded-full bg-teal-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-900">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-8">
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
