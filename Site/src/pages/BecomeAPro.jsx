import PagePlaceholder from "../components/shared/PagePlaceholder";

// Uses the transparent Navbar variant (see Layout.jsx) even as a
// placeholder, so the header treatment is already correct once Fase 3
// fills in the hero.
export default function BecomeAPro() {
  return (
    <PagePlaceholder
      eyebrow="Coming in Fase 3"
      title="Become a pro"
      description="The pro-acquisition landing page and application form ship in Fase 3 — Marketplace flow."
    />
  );
}
