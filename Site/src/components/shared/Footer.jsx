import { Link } from "react-router-dom";
import Container from "./Container";
import { useHydrated } from "../../lib/useHydrated";
import { InstagramIcon, FacebookIcon, LinkedInIcon } from "./SocialIcons";

// Neatlyfy has no real social accounts yet, so every href is null and the
// icons stay hidden. Fill in a real profile URL to make its icon appear.
const SOCIAL_LINKS = [
  { label: "Instagram", href: null, Icon: InstagramIcon },
  { label: "Facebook", href: null, Icon: FacebookIcon },
  { label: "LinkedIn", href: null, Icon: LinkedInIcon },
].filter(({ href }) => href);

// Kept intentionally light in Fase 1 — social icons, OG-driven copy, and the
// Unsplash attribution line (once Fase 2 adds photography) land in later
// phases per NEATLYFY-AUTOLOOP-PROMPT.md. Footer bg uses neutral.950, the
// "one step darker than ink" token measured from the approved mockup.
export default function Footer() {
  // The prerendered HTML carries the build year until the browser takes over.
  const year = useHydrated() ? new Date().getFullYear() : __BUILD_YEAR__;

  return (
    <footer className="bg-neutral-950 text-neutral-0">
      <Container className="grid gap-10 py-section-md sm:grid-cols-2 md:grid-cols-4">
        <div>
          <img src="/brand/neatlyfy-logo-inverse.svg" alt="Neatlyfy" className="h-7 w-auto" />
          <p className="mt-4 font-mono text-eyebrow uppercase text-muted-inverse">Find. Trust. Hire.</p>
          <Link to="/pro" className="mt-3 inline-block text-small font-semibold text-brand-400 hover:text-brand-200">
            Pro Area
          </Link>

          {SOCIAL_LINKS.length > 0 && (
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Neatlyfy on ${label}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-tap w-tap items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-colors duration-fast hover:border-brand-400 hover:text-neutral-0"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="text-h4 text-neutral-0">Services</h4>
          <ul className="mt-4 space-y-2 text-small text-neutral-300">
            <li>
              <Link to="/categories/cleaning" className="hover:text-neutral-0">
                Cleaning
              </Link>
            </li>
            <li>
              <Link to="/catalog/cleaning" className="hover:text-neutral-0">
                Cleaning catalog
              </Link>
            </li>
            <li>
              <Link to="/categories" className="hover:text-neutral-0">
                All categories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-h4 text-neutral-0">Company</h4>
          <ul className="mt-4 space-y-2 text-small text-neutral-300">
            <li>
              <Link to="/about" className="hover:text-neutral-0">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-neutral-0">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/become-a-pro" className="hover:text-neutral-0">
                Become a pro
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-h4 text-neutral-0">For pros</h4>
          <ul className="mt-4 space-y-2 text-small text-neutral-300">
            <li>
              <Link to="/pro" className="hover:text-neutral-0">
                Pro dashboard
              </Link>
            </li>
            <li>
              <Link to="/pro/premium" className="hover:text-neutral-0">
                Premium
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-neutral-800">
        <Container className="flex flex-col gap-2 py-6 text-caption text-muted-inverse sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Neatlyfy. All rights reserved.</p>
          <p>Miami, FL</p>
        </Container>
      </div>
    </footer>
  );
}
