// lucide-react@1.x dropped all brand/social icons (Instagram, Facebook,
// LinkedIn, Twitter, etc. — verified: `Object.keys(require('lucide-react'))`
// has zero matches for /insta|facebook|linkedin/i on the installed version).
// The build fails with MISSING_EXPORT if you try to import them. These three
// small inline SVGs fill that gap for Footer.jsx's placeholder social row —
// same 24x24 viewBox / stroke="currentColor" / strokeWidth 2 / round
// caps-and-joins convention as every lucide icon elsewhere in the app, so
// they sit at the same visual weight without a second icon library.

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function InstagramIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} {...common} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} {...common} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} {...common} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
