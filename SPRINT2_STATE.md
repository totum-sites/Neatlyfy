# Sprint 2 — UX + Client Area + Bug Fixes — State

- [x] T1 — Bug do reload: causa raiz real = `useEffect(() => window.scrollTo(0, 0))` com return implícito
      em `App.jsx` (React 19 chama qualquer retorno não-`undefined` como cleanup e quebra no unmount).
      Corrigido com corpo de bloco. `ChunkErrorBoundary.jsx` mantido (pedido explícito da T1), mas não é
      o que corrige este bug — ver SPRINT2_REPORT.md.
- [x] T2 — Navbar: Dashboard link (highlighted, PRO badge) + Sign in button (desktop + mobile)
- [x] T3 — `/login` (demo mode, two role cards, no form)
- [x] T4 — `/client` (customer area: active project / empty state / past projects mock / how it works)
- [x] T5 — `/categories`: category tabs bar with SOON badges, horizontal scroll on mobile
- [x] T6 — `/categories/cleaning`: prices removed, "Build your cleaning package" CTA, all CTAs → `/request?category=cleaning`
- [x] T7 — `/request`: Step 0 Contact (name+phone), 5 steps total, `?category=cleaning` preset, accumulative service checkboxes, new "Send to our team" confirmation, "Talk to a Specialist" header button, reduced panel height
- [x] T8 — `/become-a-pro`: phone field added after email
- [x] T9 — All " — " removed from user-visible text (comments left untouched)
- [x] T10 — Catalog sub-nav ("Overview | Catalog | Pros") inside `/categories/cleaning`
- [x] T11 — Confirmed `/pro` has no auth guard/redirect; "Pro Area" link added to footer

Build: `npm run build` — pass, no errors/warnings.
Lint: `npm run lint` (oxlint) — pass, no warnings.
Manual browser testing: navbar links, `/login`, `/client` (empty + active states), full `/request` flow (generic and `?category=cleaning`), `/categories` tabs, `/categories/cleaning`, `/become-a-pro` phone field — all verified working, no console errors.
