import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import Container from "./Container";
import Avatar from "./Avatar";

// "Meet Miami's cleaning pros". Names, ratings and counts are the sample data of
// src/data/pros.js, disclosed by PrototypeBanner and the footer.
export default function ProStrip({ pros, title, divider = false }) {
  return (
    <section>
      <Container>
        <div className={`py-section-md ${divider ? "border-t border-hairline" : ""}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-eyebrow uppercase text-brand-700">Local professionals</p>
              <h2 className="mt-3 text-h2">{title}</h2>
            </div>
            <Link
              to="/pros"
              className="inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-bold text-brand-700 hover:underline"
            >
              See all pros
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
            {pros.map((pro) => (
              <li key={pro.id}>
                <Link to={`/pros/${pro.slug}`} className="group flex items-center gap-4 rounded-md">
                  <Avatar pro={pro} decorative className="h-[62px] w-[62px] text-[22px] sm:h-avatarMd sm:w-avatarMd" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[18px] font-bold leading-tight tracking-[-0.032em] group-hover:text-brand-700">
                      {pro.name}
                      <BadgeCheck size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block truncate text-small text-neutral-500">{pro.business}</span>
                    <span className="mt-1 flex items-center gap-1 text-caption text-neutral-500">
                      <Star size={15} className="shrink-0 fill-[#e1a126] text-[#e1a126]" aria-hidden="true" />
                      <span className="sr-only">Rated </span>
                      <span className="font-bold text-neutral-900">{pro.rating.toFixed(1)}</span>
                      <span>
                        ({pro.reviewCount}) · {pro.neighborhood}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
