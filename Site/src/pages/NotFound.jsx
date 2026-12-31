import { Link } from "react-router-dom";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";

// Catch-all for unknown URLs, also used by CategorySoon for unknown slugs.
export default function NotFound() {
  return (
    <section className="border-t border-hairline py-section-lg">
      <Seo title="Page not found" description="This address does not match a page on Neatlyfy." noindex />
      <Container className="max-w-2xl">
        <p className="font-mono text-eyebrow uppercase text-neutral-500">Error 404</p>
        <h1 className="mt-2 text-h2 text-neutral-900">Page not found.</h1>
        <p className="mt-4 max-w-prose68 text-bodyLarge text-neutral-700">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button as={Link} to="/">
            Back to Home
          </Button>
          <Button as={Link} to="/categories/cleaning" variant="outline">
            Explore Cleaning
          </Button>
        </div>
      </Container>
    </section>
  );
}
