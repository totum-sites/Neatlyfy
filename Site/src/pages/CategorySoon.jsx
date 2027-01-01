import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Mail, Info, Sparkles } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import { PolicyLink } from "../components/request/fields";
import { categories } from "../data/categories";
import { getCategoryIcon } from "../lib/icons";
import NotFound from "./NotFound";

// /categories/:slug — every category besides "cleaning" renders this shared
// "coming soon" template. No fake pro counts or ratings, ever (CI-01). The
// "notify me" form is visual only: it never leaves the browser — there is no
// backend to send it to yet, per NEATLYFY-AUTOLOOP-PROMPT.md Fase 2 scope.
export default function CategorySoon() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNotify(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  // Checked after the hooks so they run in the same order on every render.
  if (!category) return <NotFound />;

  const { name } = category;
  const Icon = getCategoryIcon(category.icon);

  return (
    <div>
      <Seo
        title={`${name} is not live yet`}
        description={`${name} is planned for Neatlyfy in the Bay Area. Cleaning is the only category taking requests today.`}
        path={`/categories/${category.slug}`}
      />

      <section className="border-t border-hairline py-section-lg">
        <Container narrow="max-w-2xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-small text-neutral-600">
            <Link to="/" className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-neutral-900">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/categories" className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-neutral-900">
              Categories
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-900">{name}</span>
          </nav>

          <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
            <Icon size={28} />
          </div>

          <p className="mt-6 text-eyebrow uppercase text-brand-700">Coming soon</p>
          <h1 className="mt-2 text-h2 text-neutral-900">{name} isn't live yet.</h1>
          <p className="mt-4 max-w-prose68 text-bodyLarge text-neutral-700">
            Cleaning is the only category taking requests today. {name} is on our roadmap, and every pro who joins
            will go through the same background check as our cleaning pros.
          </p>

          {submitted ? (
            <div className="mt-8 flex items-center gap-3 rounded-lg border border-brand-200 bg-brand-50 px-5 py-4 text-body text-brand-900">
              <Info size={20} className="shrink-0 text-brand-700" />
              <span>This is a prototype, so your email wasn't sent or saved. You won't get a notification.</span>
            </div>
          ) : (
            <>
              <form
                onSubmit={handleNotify}
                className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
                aria-label={`Get notified when ${name} launches`}
              >
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <div className="flex h-tap shrink-0 items-center sm:flex-1 gap-2 rounded-md border border-hairline-strong bg-neutral-0 px-4 focus-within:ring-2 focus-within:ring-brand-700">
                  <Mail size={18} className="shrink-0 text-neutral-500" />
                  <input
                    id="notify-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="h-full w-full bg-transparent text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                  />
                </div>
                <Button type="submit" size="md" className="w-full sm:w-auto">
                  Notify me
                </Button>
              </form>
              <p className="mt-3 text-small text-neutral-600">
                When signups open, we will email you once, when {name} opens in your area, and you can unsubscribe at
                any time. See our <PolicyLink to="/privacy">Privacy Policy</PolicyLink>.
              </p>
            </>
          )}

          <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-small text-neutral-600">
              <Sparkles size={16} className="shrink-0 text-brand-700" />
              Cleaning is live right now, with 14 services covered.
            </p>
            <Button as={Link} to="/categories/cleaning" variant="outline" size="sm">
              Explore Cleaning
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
