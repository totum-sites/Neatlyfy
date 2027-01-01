import { Link } from "react-router-dom";
import Container from "./Container";

// Shared layout of /privacy and /terms.
export default function PolicyPage({ title, updated, intro, sections, closing }) {
  return (
    <Container narrow="max-w-3xl" className="py-section-sm">
      <h1 className="text-h2 text-neutral-900">{title}</h1>
      <p className="mt-2 text-small text-neutral-600">Last updated {updated}</p>
      <p className="mt-5 text-bodyLarge text-neutral-700">{intro}</p>

      {sections.map(({ title: heading, items }) => (
        <section key={heading} className="mt-9">
          <h2 className="text-h4 text-neutral-900">{heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-neutral-700 marker:text-brand-600">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-9 border-t border-hairline pt-6 text-body text-neutral-700">
        {closing}{" "}
        <Link to="/" className="font-semibold text-brand-700 underline underline-offset-4">
          Back to home
        </Link>
      </p>
    </Container>
  );
}
