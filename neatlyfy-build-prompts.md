# Neatlyfy MVP — Build Prompts for Claude Cowork
**Version:** 1.0 — 2026-08-01  
**Mode:** LITE sprint · 6 screens · Clickable MVP  
**Use:** Paste SYSTEM CONTEXT first. Then paste each screen prompt in order.

---

## ⚙️ SYSTEM CONTEXT — Paste this first

```
You are building Neatlyfy — a clean, premium local services marketplace MVP for a client presentation.

# PROJECT BRIEF
Name: Neatlyfy
Tagline: "Find a pro, not a headache."
Type: Local services marketplace (inspired by Thumbtack, but simpler and more premium)
Goal: Clickable 6-screen MVP — it must look like a real product, not a prototype
Language: English default, with EN | ES toggle in the nav
Target audience: Quality-conscious users who want fast, transparent service booking

# TECH STACK
- React 18 + React Router v6
- Tailwind CSS (no pre-built UI library — build custom components)
- Lucide React for icons
- Google Fonts: Inter (weights: 400, 500, 600, 700)
- No backend. 100% mock data. All state is React state.

# DESIGN SYSTEM

## Colors (confirmed from logo — 2026-08-01)
Primary:         #2B72C8  (logo blue — left house, trust/foundation)
Primary-dark:    #1A5BAD
Primary-light:   #EBF4FF
Teal:            #12B5A5  (logo teal — right house + checkmark, action/verification)
Teal-dark:       #0D9B8D
Teal-light:      #E4F7F5
Dark:            #1A1A1A  (logo wordmark color — near black)
Mid:             #64748B
Light:           #94A3B8
Surface:         #F8FAFC
White:           #FFFFFF
Border:          #E2E8F0
Star-gold:       #F59E0B  (for star ratings only)
Trust-teal:      #12B5A5  (Trust Score badge = teal, matches the checkmark in logo)

SEMANTICS:
- Primary CTAs (Find Pros, Request Quote, Join Free): bg-teal text-white
- Secondary / links: text-primary
- Trust Score badge: bg-teal text-white
- Stars: star-gold
- Nav active state: text-teal or border-b-teal

## Typography
Font: Nunito (Google Fonts) — weight 400, 600, 700, 800
Why Nunito: The "neatlyfy" wordmark uses a heavy rounded geometric — Nunito is the closest match available on Google Fonts.
Import: <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
Tailwind config: fontFamily: { sans: ['Nunito', 'sans-serif'] }

H1:     font-size 56px, font-weight 800, line-height 1.1, letter-spacing -0.02em
H2:     font-size 36px, font-weight 700, line-height 1.2
H3:     font-size 24px, font-weight 700, line-height 1.3
Body:   font-size 16px, font-weight 400, line-height 1.6
Small:  font-size 14px, line-height 1.5
Caption: font-size 12px

## Spacing & Shape
Base unit: 4px (Tailwind standard)
Card radius: rounded-xl (12px)
Button radius: rounded-lg (8px)
Input radius: rounded-lg (8px)
Shadows: shadow-sm for subtle, shadow-md for cards, shadow-lg for modals

## Components pattern
NO: equal 3-column feature grids, purple/violet gradients, heavy glassmorphism, generic hero mesh
YES: asymmetric layouts, subtle depth, real hierarchy, purposeful white space

# APP ROUTES (React Router v6)
/               → Home
/categories     → Categories
/request        → Request Wizard (4-step, stateful)
/pros           → Professionals List
/pros/:id       → Pro Profile (use mock pro id=1)
/become-a-pro   → Become a Pro

# SHARED COMPONENTS (build first, use everywhere)

## <Navbar />
- Logo: Use SVG/inline version of the logo OR display both icon + wordmark
  Option A (easiest for MVP): Show the house icon as two overlapping colored divs (blue + teal, house shape via clip-path) + "neatlyfy" text in font-extrabold text-[#1A1A1A]
  Option B: <img src="/logo.png" alt="neatlyfy" className="h-8" /> if logo file is available in /public
- Links: Home · Find a Pro · Categories · Become a Pro
- Right: EN | ES toggle (language state, no real translation needed in MVP) + "Sign In" button (ghost, text-primary) + "Post a Job" button (bg-teal text-white)
- Mobile: hamburger menu
- Sticky, background white, border-b border-border, z-50

## <Footer />
- 3-column: Brand+tagline | Links | Contact/social
- Background #0F172A, text light
- Copyright: © 2026 Neatlyfy. All rights reserved.

## <ProCard /> — reusable across screens
Props: name, photo, rating, reviewCount, priceRange, tags[], trustScore, availableToday, location
Layout: photo (80px square, rounded-full) | name + Trust Score | tagline | price range | tags | CTA button

## Mock data file: src/data/mockData.js
Create with:

CATEGORIES (16):
Plumbing, Cleaning, Electrical, Moving, Painting, Landscaping, HVAC, Handyman,
Carpentry, Roofing, Pest Control, Appliance Repair, Interior Design, Photography, Tutoring, Pet Care

PROS (4 mock entries):
{
  id: 1,
  name: "Michael Torres",
  photo: null, // placeholder avatar
  rating: 4.9,
  reviewCount: 127,
  priceRange: "From $85/hr",
  trustScore: 98,
  tags: ["Background checked", "Licensed", "Fast responder"],
  availableToday: true,
  location: "Miami, FL",
  bio: "Licensed plumber with 12+ years of experience. Specializing in emergency repairs and bathroom remodels.",
  services: ["Drain cleaning", "Pipe repair", "Water heater install", "Faucet replacement"],
  portfolio: [], // placeholder images
  responseTime: "Usually responds in 30 min"
},
{
  id: 2,
  name: "Sara Chen",
  photo: null,
  rating: 4.8,
  reviewCount: 89,
  priceRange: "From $60/hr",
  trustScore: 95,
  tags: ["Background checked", "Insured"],
  availableToday: false,
  location: "Miami, FL",
  bio: "Professional home cleaner with a team of 3. Deep cleaning, move-in/out, and recurring weekly services.",
  services: ["Deep cleaning", "Regular cleaning", "Move-in/out", "Office cleaning"],
  portfolio: [],
  responseTime: "Usually responds in 1 hour"
},
{
  id: 3,
  name: "James Rivera",
  photo: null,
  rating: 4.7,
  reviewCount: 54,
  priceRange: "From $95/hr",
  trustScore: 92,
  tags: ["Licensed", "Certified"],
  availableToday: true,
  location: "Miami, FL",
  bio: "Master electrician. Residential and commercial wiring, panel upgrades, and EV charger installation.",
  services: ["Wiring", "Panel upgrade", "EV charger", "Lighting install"],
  portfolio: [],
  responseTime: "Usually responds in 2 hours"
},
{
  id: 4,
  name: "Emily Nguyen",
  photo: null,
  rating: 5.0,
  reviewCount: 203,
  priceRange: "From $200/job",
  trustScore: 99,
  tags: ["Background checked", "Licensed", "Top Pro"],
  availableToday: true,
  location: "Miami, FL",
  bio: "Top-rated handywoman. No job too small. Furniture assembly, mounting, minor repairs, and more.",
  services: ["Furniture assembly", "TV mounting", "Minor repairs", "Painting touch-ups"],
  portfolio: [],
  responseTime: "Usually responds in 20 min"
}

TESTIMONIALS (for Become a Pro):
[
  { name: "Carlos M.", trade: "Plumber", city: "Miami", text: "I used to spend $300/month on ads. Now Neatlyfy brings me 8-10 quality leads per week for way less." },
  { name: "Linda K.", trade: "House Cleaner", city: "Orlando", text: "I built my whole client base through Neatlyfy. Full schedule in 3 months." },
  { name: "Andre B.", trade: "Electrician", city: "Tampa", text: "The quality of leads is night and day compared to other platforms. Clients actually respond." }
]

# TRUST SCORE BADGE COMPONENT
<TrustBadge score={98} />
Visual: teal pill/badge with checkmark icon (Lucide CheckCircle2) + score number + "Vetted" label
Color: bg-teal (#12B5A5) text-white, shadow-sm, rounded-full
Rationale: the teal checkmark in the logo = verification/trust. Badge must use same color.

# i18n MOCK
const translations = {
  en: {
    hero_headline: "Find a pro, not a headache.",
    hero_sub: "Describe what you need. Get matched with vetted professionals near you. Book with confidence.",
    search_placeholder: "What do you need help with? e.g. 'fix my leaky faucet'",
    find_pros_cta: "Find Pros",
    how_it_works: "How it works",
    become_a_pro: "Become a Pro",
    sign_in: "Sign In",
    post_a_job: "Post a Job"
  },
  es: {
    hero_headline: "Encuentra un profesional, sin complicaciones.",
    hero_sub: "Describe lo que necesitas. Conecta con profesionales verificados cerca de ti. Reserva con confianza.",
    search_placeholder: "¿Qué necesitas? ej: 'reparar mi grifo'",
    find_pros_cta: "Buscar Profesionales",
    how_it_works: "Cómo funciona",
    become_a_pro: "Soy Profesional",
    sign_in: "Iniciar Sesión",
    post_a_job: "Publicar Trabajo"
  }
}
```

---

## 📱 SCREEN 1 — Home (build first)

```
Build the Home page (route: /) for Neatlyfy.

Use the system context above for design tokens, components, and mock data.

LAYOUT (top to bottom):

1. NAVBAR (shared component, import and use)

2. HERO SECTION
   - Full-width, min-height 80vh, vertically centered content
   - Background: white with subtle diagonal grid pattern (very light #E2E8F0 lines, 40px grid)
   - Left column (60%): 
     * Tag chip: "10,000+ vetted pros · ⭐ 4.8 avg" (pill, border-border, text-mid, font-medium 12px)
     * H1: "Find a pro, not a headache." (font-size: 56px, dark, tracking-tight)
     * Sub: "Describe what you need. Get matched with vetted professionals near you. Book with confidence." (18px, text-mid, max-width: 480px)
     * Search bar: large, shadow-md, rounded-xl, padding 20px
       - Icon: Search (Lucide, text-mid)
       - Input: placeholder "What do you need help with? e.g. 'fix my leaky faucet'"
       - Button: "Find Pros →" (accent bg, white text, font-semibold, px-6 py-3 rounded-lg)
       - Below search: quick chips: [Plumbing] [Cleaning] [Electrical] [Moving] [Painting] [More ▾]
   - Right column (40%): abstract illustration placeholder
       - Use a clean placeholder: div with gradient from primary-light to white, rounded-2xl, containing icons arranged asymmetrically (Wrench, Sparkles, Home, Star from Lucide, each in a floating card with shadow-md)
   
3. TRUST STRIP
   - 3 stats side by side, center-aligned, py-8, bg-surface, border-y border-border
   - "10,000+" / "Vetted Pros" | "50,000+" / "Jobs Completed" | "4.8★" / "Average Rating"
   - Each: number in font-bold text-primary text-2xl, label in text-mid text-sm

4. HOW IT WORKS
   - Section title: "Simple. Fast. Reliable." centered, H2
   - 3 steps horizontal (NOT equal cards — use numbered timeline style)
     1. "Describe your need" — icon MessageSquare, number "01" in large text-primary-light
     2. "Get matched instantly" — icon Users, number "02"
     3. "Book with confidence" — icon CheckCircle, number "03"
   - Connecting dashed line between steps (CSS border-dashed)

5. FEATURED PROS
   - Section: "Top Rated Professionals Near You"
   - Right-aligned link: "See all pros →" (text-primary)
   - 3 <ProCard /> components using mock pros 1, 2, 3
   - Layout: 3 columns desktop, 1 column mobile
   - Note: cards should NOT be exactly equal height — let content flow naturally

6. CATEGORIES PREVIEW
   - Section: "Browse by Category"
   - Subtitle: "From home repairs to personal services — find the right pro for any job."
   - 8-category grid (4-col desktop, 2-col mobile)
   - Category chip: icon (Lucide) + label + "X pros" count (mock numbers 40-300)
   - On click: navigate to /categories
   - "View all 16 categories →" link below grid

7. SOCIAL PROOF BANNER
   - Full-width, bg-primary, text-white
   - Quote: "Finally a platform that actually delivers quality leads. My business doubled in 90 days."
   - Attribution: "— Carlos M., Licensed Plumber · Miami, FL"
   - Right side CTA: "Are you a pro? Join free →" button (white bg, accent text)

8. FOOTER (shared component)

BEHAVIOR:
- Search bar: on submit, navigate to /pros?q={searchTerm}
- Category chips: on click, navigate to /pros?category={name}
- "Find Pros" CTA: navigate to /request
- All navigation links wired to React Router

RESPONSIVE:
- Mobile: stack hero columns vertically, hide right illustration, reduce H1 to 36px
- Tablet: 2-col grid for categories
- Desktop: full layout as described
```

---

## 📂 SCREEN 2 — Categories

```
Build the Categories page (route: /categories) for Neatlyfy.

LAYOUT:

1. NAVBAR

2. PAGE HEADER
   - Breadcrumb: Home > Categories
   - H2: "All Services"
   - Subtitle: "16 categories · 10,000+ vetted professionals"
   - Persistent search bar (same style as Home, but smaller — 48px height)

3. CATEGORY GRID
   - All 16 categories from mock data
   - 4-col desktop, 2-col mobile, 3-col tablet
   - Category card:
     * Icon (Lucide — pick the closest match per category)
     * Category name (font-semibold, 16px)
     * Pro count: "132 pros" (text-mid, 14px)
     * Hover: shadow-md, border-primary (subtle)
   - Popular badge: show on top 4 categories (Plumbing, Cleaning, Electrical, Moving)
   - On click: navigate to /pros?category={name}

4. POPULAR THIS WEEK
   - Section below grid
   - Title: "Popular This Week"
   - 3 horizontal cards: category icon + name + "XX new jobs posted this week"
   - CTA on each: "See Pros →"

5. CAN'T FIND SECTION
   - Simple callout: "Can't find what you're looking for?"
   - Text: "Tell us what you need and we'll match you with the right pro."
   - Button: "Post a Custom Request →" → navigate to /request

6. FOOTER
```

---

## 🧙 SCREEN 3 — Request Wizard (4-step)

```
Build the Request Wizard (route: /request) for Neatlyfy.
This is a 4-step stateful flow. Use React state (useState + currentStep 1-4).

LAYOUT:
- No footer during wizard (distraction-free)
- Top: Neatlyfy logo (left) + "Step X of 4" progress indicator (right) + X close button
- Progress bar: thin bar at top, fills 25% per step, bg-primary
- Center content changes per step

STEP 1 — What do you need?
- H3: "What type of help do you need?"
- Large text input: "Describe your project..." (min-height: 120px, textarea)
- Below: "Or choose quickly:"
- Quick-select chip grid: 8 options: Repair · Install · Replace · Inspect · Clean · Move · Design · Other
- Chips are toggleable (can select one)
- CTA: "Next →" button (accent, full-width on mobile)
- Back: n/a (first step)

STEP 2 — Where?
- H3: "Where do you need the service?"
- Location input with icon Pin (Lucide)
- Placeholder: "City, neighborhood, or ZIP code"
- Below input: "📍 Use my current location" text button (text-primary)
- CTA: "Next →" | Back: "← Back"

STEP 3 — When?
- H3: "When do you need it?"
- 4 option cards (stacked, radio-style):
  * ⚡ ASAP — "Within the next 24 hours"
  * 📅 This week — "Flexible, but soon"
  * 🗓️ This month — "I'm planning ahead"
  * 💭 Just browsing — "Getting an estimate"
- Selected card: border-primary bg-primary-light
- CTA: "Next →" | Back: "← Back"

STEP 4 — Any details?
- H3: "Tell the pro more about your project"
- Subtitle: "Optional — but helps you get better quotes"
- Text area: "e.g. The sink has been leaking for 2 days, it's under the kitchen counter..." (optional)
- Photo upload zone: dashed border, "📷 Add photos" label, "Up to 3 photos" hint (mock — no real upload)
- CTA: "Find Pros Now →" (accent, large) → navigate to /pros
- Back: "← Back"

TRANSITION:
- After "Find Pros Now": show brief loading state (1.5s animation)
  * Text: "Finding pros near you..."
  * Spinning icon (Lucide Loader2)
  * Then navigate to /pros

STATE: track all 4 values (service description, location, timing, details) in state for passing to /pros (mock, no real filtering)
```

---

## 👥 SCREEN 4 — Professionals List

```
Build the Professionals List page (route: /pros) for Neatlyfy.

LAYOUT:

1. NAVBAR

2. RESULTS HEADER
   - Breadcrumb: Home > Search Results
   - H3: "Pros near Miami, FL" (or use query param if provided)
   - Count: "4 professionals found" (mock)
   - Sort dropdown: Best Match / Highest Rated / Lowest Price / Most Reviews

3. FILTER BAR (horizontal, sticky below navbar)
   - Pills: "Rating: 4.5+" · "Price: Any" · "Available Today" · "Background Checked" · "Licensed"
   - Each is toggleable pill (border, text-mid → border-primary bg-primary-light text-primary when active)
   - "Clear filters" link (appears when any active)

4. RESULTS + SIDEBAR LAYOUT (desktop: 2 cols)
   - Left (66%): pro cards list
   - Right (34%): map placeholder (gray div with "Map view · Premium feature" overlay and a MapPin icon)

5. PRO CARDS (all 4 mock pros)
   Each card (horizontal layout, desktop):
   - Left: Photo placeholder (80px square, rounded-full, bg gradient placeholder)
   - Center:
     * Name (font-semibold) + TrustBadge (inline)
     * Tagline (1 line): derived from first service + location
     * Tags: ["✅ Background checked", "⚡ Fast responder"] (small pills, border-border)
     * Stars: ★★★★★ (4.9) · "127 reviews" | "$ From $85/hr"
   - Right:
     * "Available today" badge (green, conditional on data)
     * "View Profile →" button (primary outline)
     * ♡ Save (ghost icon button)
   - Mobile: stack vertically, photo on top

   FIRST CARD: Add "Featured Pro" label at top-right corner (amber bg, small text)

6. LOAD MORE
   - "Showing 4 of 127 professionals"
   - "Load more" button (ghost, centered) → mock (just shows 4 forever)

7. FOOTER
```

---

## 🪪 SCREEN 5 — Pro Profile

```
Build the Pro Profile page (route: /pros/:id, use mock pro id=1 — Michael Torres) for Neatlyfy.

LAYOUT:

1. NAVBAR

2. COVER + HERO
   - Cover: full-width 220px div, gradient bg (primary to primary-light)
   - Overlapping avatar: 120px circle, bg-surface border-4 border-white shadow-lg, positioned -bottom-12
   - Below cover (with overlap padding):
     * Name (H2) + Verified checkmark (Lucide BadgeCheck, text-primary)
     * TrustBadge (score: 98)
     * Stars (4.9) · "127 reviews" · "198 jobs completed" · "Member since 2022"
     * Location: "📍 Miami, FL"

3. ACTION BAR (desktop: right sidebar; mobile: sticky bottom bar)
   - Primary CTA: "Request a Quote" (accent, full-width)
   - Secondary: "💬 Chat on WhatsApp" (whatsapp green #25D366, icon, outline style)
   - Response time: "⚡ Usually responds in 30 min"
   - "Add to favorites" ♡ link

4. ABOUT
   - Section "About Michael"
   - Bio text from mock data
   - Tags: services list as chips (rounded-full, border-border, text-mid, text-sm)

5. SERVICES & PRICING
   - Table-style list: Service name | Price range
   - Drain cleaning · From $85 | Pipe repair · From $150 | etc.

6. PORTFOLIO
   - Section "Portfolio"
   - 6-cell grid (3-col desktop, 2-col mobile)
   - Each cell: 160px square, bg gradient placeholder with a subtle icon center
   - Last cell: "+ View all 24 photos" overlay

7. REVIEWS
   - Section "Reviews (127)"
   - Filter: "All" / "5★" / "4★" / "3★ or below" (pill tabs)
   - 3 mock review cards:
     {reviewer: "Jennifer M.", stars: 5, date: "2 weeks ago", text: "Michael was incredibly professional and fixed our pipe leak same-day. Highly recommend!"},
     {reviewer: "David K.", stars: 5, date: "1 month ago", text: "Fair price, fast response, excellent work. Will definitely hire again."},
     {reviewer: "Ana L.", stars: 4, date: "2 months ago", text: "Good work overall. Took a bit longer than expected but the quality was great."}
   - "See all 127 reviews →" link

8. STICKY MOBILE BOTTOM BAR
   - Fixed bottom, bg-white, border-t border-border, shadow-lg
   - "Request a Quote" (accent, flex-1) | "WhatsApp" (green icon, flex-shrink-0)
   - Only visible on mobile (hidden md:hidden → shown on mobile)

9. FOOTER
```

---

## 🤝 SCREEN 6 — Become a Pro

```
Build the Become a Pro page (route: /become-a-pro) for Neatlyfy.

LAYOUT:

1. NAVBAR

2. HERO
   - Split layout: left text (60%), right visual (40%)
   - Left:
     * Tag chip: "Join 10,000+ professionals"
     * H1: "Grow your business. We bring the clients."
     * Sub: "Join thousands of professionals already using Neatlyfy to get more jobs and grow faster."
     * CTA: "Join Free →" (accent, large, rounded-lg) — note: "No credit card required" below it in text-mid text-sm
   - Right: 3 stacked mock stat cards with shadow-md:
     * Card 1: "💼 8-10 leads/week — on average per active pro"
     * Card 2: "📈 $0 upfront — pay only when you get work"
     * Card 3: "⭐ 4.8 avg rating — across all platform reviews"
   - Background: white, subtle pattern

3. BENEFITS (3 columns)
   NOT equal hero cards. Use an asymmetric feature section:
   - Large left block (Primary benefit): "More Leads, Less Hassle" — icon Briefcase, full description paragraph
   - Right side: 2 stacked smaller blocks:
     * "No Upfront Cost" — icon DollarSign
     * "You're in Control" — icon Settings
   - All blocks: rounded-xl, shadow-sm, padding-8

4. HOW IT WORKS FOR PROS
   - Title: "How Neatlyfy works for professionals"
   - 3-step timeline (same style as Home "How it works"):
     1. "Create your profile" — Takes 5 minutes. Add your services, rates, and portfolio.
     2. "Get matched with clients" — Clients in your area find you based on their needs.
     3. "Grow your business" — More reviews, more leads, more revenue.

5. TESTIMONIALS
   - Title: "Real pros, real results."
   - 3 cards (horizontal scroll on mobile, 3-col on desktop)
   - Each: photo placeholder (avatar initials) | quote | name + trade + city
   - Use TESTIMONIALS mock data

6. SIGN UP FORM TEASER
   - Section: "Ready to start getting clients?"
   - Background: bg-primary, text-white, rounded-2xl, padding-12
   - Form fields: Name | Trade/Service | Phone | Email
   - CTA: "Create My Free Profile →" (white bg, accent text, rounded-lg)
   - Below: "✅ Free to join · ✅ No subscription · ✅ Cancel anytime"

7. FAQ (3 items, accordion)
   Q: How does pricing work?
   A: You only pay when you connect with a client who is ready to hire. No monthly fees, no upfront costs.
   
   Q: How do I get my first clients?
   A: Complete your profile with photos and a strong bio. Respond fast to requests — pros who respond in under 1 hour get 3x more jobs.
   
   Q: Can I choose which jobs I take?
   A: Yes. You see the job details and client location before deciding to respond. You're always in control.

8. FOOTER
```

---

## 🔗 WIRING CHECKLIST (run after all screens)

```
After all 6 screens are built, do a final wiring pass:

1. All <Link> and navigate() calls go to the correct routes
2. NavBar links work on all pages
3. Home search → /pros
4. Home category chips → /pros?category=X
5. Category cards → /pros?category=X
6. Pro cards "View Profile" → /pros/1
7. Request Wizard final step → /pros
8. Become a Pro CTA → /become-a-pro (from nav/home)
9. EN|ES toggle changes displayed text in hero/nav (mock - just swap key visible strings)
10. Mobile responsive: test at 375px width — all screens must be usable

FINAL SANITY CHECK:
- No placeholder text like "Lorem ipsum" anywhere
- All buttons have hover states (Tailwind hover: prefix)
- All cards have consistent padding (p-6 or p-8)
- Trust Score badge appears on every pro card and profile
- WhatsApp CTA uses color #25D366
- Footer appears on all pages except during Request Wizard
```
