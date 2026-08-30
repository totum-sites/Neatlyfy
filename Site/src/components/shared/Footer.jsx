import { Link } from "react-router-dom";
import Container from "./Container";
import { InstagramIcon, FacebookIcon, LinkedInIcon } from "./SocialIcons";

// PLACEHOLDER — Neatlyfy doesn't have real social accounts yet. Same pattern
// as WHATSAPP_NUMBER_TODO / CONTACT_EMAIL (Contact.jsx, Fase 4): href="#"
// is an obviously-inert placeholder (never a guessed real handle) so nobody
// accidentally follows a link to someone else's account. Rael: replace each
// "#" with the real profile URL once the accounts exist, per Fase 6 scope
// ("URLs sociais" in AUTOLOOP_REPORT.md pendencies).
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedInIcon },
];

// Kept intentionally light in Fase 1 — social icons, OG-driven copy, and the
// Unsplash attribution line (once Fase 2 adds photography) land in later
// phases per NEATLYFY-AUTOLOOP-PROMPT.md. Footer bg uses neutral.950, the
// "one step darker than ink" token measured from the approved mockup.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-neutral-0">
      <Container className="grid gap-10 py-section-md sm:grid-cols-2 md:grid-cols-4">
        <div>
          <img src="/brand/neatlyfy-logo-inverse.svg" alt="Neatlyfy" className="h-7 w-auto" />
          <p className="mt-4 text-eyebrow uppercase tracking-widest text-teal-400">Find. Trust. Hire.</p>
          <Link to="/pro" className="mt-3 inline-block text-small font-semibold text-teal-300 hover:text-teal-200">
            Pro Area
          </Link>

          {/* Social icons — placeholder URLs, see SOCIAL_LINKS comment above */}
          <div className="mt-5 flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`Neatlyfy on ${label} (coming soon)`}
                target={href === "#" ? undefined : "_blank"}
                rel={href === "#" ? undefined : "noreferrer"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-colors duration-fast hover:border-teal-400 hover:text-neutral-0"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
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
        <Container className="flex flex-col gap-2 py-6 text-caption text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Neatlyfy. All rights reserved.</p>
          <p>Miami, FL</p>
        </Container>
      </div>

      <div className="border-t border-neutral-800">
        <Container className="py-4 text-caption text-neutral-500">
          <p>
            Photography via{" "}
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-neutral-300"
            >
              Unsplash
            </a>
            .
          </p>
        </Container>
      </div>
    </footer>
  );
}
