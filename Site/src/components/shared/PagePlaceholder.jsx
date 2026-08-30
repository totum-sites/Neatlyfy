import Container from "./Container";

// Fase 1 ships all 17 routes as thin placeholders so navigation and the
// Vercel preview are complete end to end; real content lands phase by phase
// per NEATLYFY-AUTOLOOP-PROMPT.md.
export default function PagePlaceholder({ eyebrow, title, description }) {
  return (
    <Container className="py-section-lg">
      {eyebrow && <p className="text-eyebrow uppercase tracking-widest text-teal-700">{eyebrow}</p>}
      <h1 className="mt-3 text-h2 text-neutral-900">{title}</h1>
      {description && <p className="mt-4 max-w-prose68 text-body text-neutral-700">{description}</p>}
    </Container>
  );
}
