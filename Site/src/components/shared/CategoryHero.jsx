import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Photo from "./Photo";

// Mint card with the photo cut by a curve. `crumbs` are the links before `current`.
export default function CategoryHero({ crumbs, current, title, text, photo, alt, children }) {
  return (
    <section className="relative mx-3 flex flex-col overflow-hidden rounded-[19px] bg-brand-50 sm:mx-7 sm:min-h-[386px] sm:flex-row sm:items-center sm:rounded-[26px]">
      <Photo
        photo={photo}
        sizes="(min-width: 640px) 46vw, 100vw"
        priority
        alt={alt}
        className="h-[195px] w-full object-cover object-[50%_53%] sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-[46%] sm:[border-radius:50%_0_0_50%/120%_0_0_120%]"
      />
      <div className="relative mx-auto w-full max-w-container px-4 pb-7 pt-5 sm:px-10 sm:py-10 lg:px-[calc(clamp(20px,calc(9vw-30px),100px)-28px)]">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[12px] text-[#315045] sm:max-w-[48%] sm:text-small"
        >
          {crumbs.map(({ to, label }) => (
            <Fragment key={to}>
              <Link to={to} className="inline-flex min-h-[44px] min-w-[44px] items-center font-bold hover:text-brand-700">
                {label}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
            </Fragment>
          ))}
          <span aria-current="page">{current}</span>
        </nav>
        <h1 className="mt-4 text-[36px] font-bold leading-[1.02] tracking-[-0.055em] sm:mt-6 sm:max-w-[50%] sm:text-[clamp(2.625rem,4.45vw,4.1875rem)]">
          {title}
        </h1>
        <p className="mb-5 mt-3 text-body text-[#315045] sm:mb-6 sm:max-w-[min(48%,520px)] sm:text-bodyLarge">{text}</p>
        {children}
      </div>
    </section>
  );
}
