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

const COLUMNS = [
  {
    title: "Services",
    links: [
      { to: "/categories/cleaning", label: "Cleaning" },
      { to: "/catalog/cleaning", label: "Cleaning catalog" },
      { to: "/categories", label: "All categories" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
      { to: "/privacy", label: "Privacy" },
      { to: "/terms", label: "Terms" },
    ],
  },
  {
    title: "For pros",
    links: [
      { to: "/pro", label: "Dashboard" },
      { to: "/become-a-pro", label: "Become a pro" },
      { to: "/pro/premium", label: "Premium" },
    ],
  },
];

export default function Footer() {
  // The prerendered HTML carries the build year until the browser takes over.
  const year = useHydrated() ? new Date().getFullYear() : __BUILD_YEAR__;

  return (
    <footer className="border-t border-hairline bg-neutral-0 pt-8 md:pt-14">
      <Container>
        <div className="grid grid-cols-3 gap-x-2.5 gap-y-6 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-3 md:col-span-1">
            <Link to="/" aria-label="Neatlyfy home" className="inline-flex min-h-[44px] items-center">
              <img src="/brand/neatlyfy-logo.svg" alt="" width="129" height="32" loading="lazy" className="h-8 w-auto" />
            </Link>
            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={`Neatlyfy on ${label}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-tap w-tap items-center justify-center rounded-md border border-hairline text-neutral-600 hover:text-brand-700"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-caption font-bold md:text-body md:font-bold">{title}</h2>
              <ul className="mt-2">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center text-caption font-normal text-neutral-600 hover:text-brand-700 hover:underline md:text-[15px]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-hairline pb-24 pt-6 text-caption font-normal text-neutral-500 md:mt-10 md:flex-row md:justify-between md:pb-8">
          <p>&copy; {year} Neatlyfy · San Francisco Bay Area</p>
          <p>Prototype · Sample profiles and reviews. Forms don&apos;t send data.</p>
        </div>
      </Container>
    </footer>
  );
}
