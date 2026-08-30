import PagePlaceholder from "../components/shared/PagePlaceholder";

// No Navbar/Footer on this route (see App.jsx) — the 4-step wizard has its
// own ink side panel per composition-map.md.
export default function RequestWizard() {
  return (
    <PagePlaceholder
      eyebrow="Coming in Fase 3"
      title="Request a quote"
      description="The 4-step request wizard ships in Fase 3 — Marketplace flow."
    />
  );
}
