import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import Button from "./Button";
import Photo from "./Photo";
import { servicePhotos } from "../../lib/photos";
import { cleaningServices } from "../../data/cleaningServices";
import { featuredServices, upcomingCategories, workspaceLinks } from "../../data/navMenu";

const EYEBROW = "text-[10px] font-bold uppercase tracking-[0.115em] text-brand-700 sm:text-[12px]";

export function CategoriesMenu({ onNavigate }) {
  return (
    <div className="grid gap-4 md:grid-cols-[28%_1fr] md:gap-8">
      <div className="relative rounded-[15px] bg-[#e6f8f1] p-4 md:p-6">
        <p className={`flex items-center gap-2.5 ${EYEBROW}`}>
          <span className="h-2 w-2 rounded-full bg-[#00ab77]" aria-hidden="true" />
          Available in the Bay Area
        </p>
        <Link to="/categories/cleaning" onClick={onNavigate} className="block hover:text-brand-700">
          <Photo
            photo={servicePhotos["residential-cleaning"]}
            sizes="(min-width: 900px) 260px, 90px"
            alt=""
            className="absolute right-3 top-3 h-[78px] w-[90px] rounded-md object-cover md:static md:mb-4 md:mt-5 md:h-[135px] md:w-full"
          />
          <span className="mt-2 flex items-center gap-2 text-[21px] font-bold leading-tight tracking-[-0.03em] md:mt-0 md:justify-between md:text-[22px]">
            Cleaning
            <ArrowRight size={18} className="hidden md:block" aria-hidden="true" />
          </span>
          <span className="mt-1 block text-small text-neutral-500">{cleaningServices.length} services available</span>
        </Link>
        <ul className="mt-4 hidden border-t border-[#c4dfd6] pt-3 md:block">
          {featuredServices.map((service) => (
            <li key={service.slug}>
              <Link
                to={`/request?service=${service.slug}`}
                onClick={onNavigate}
                className="flex min-h-[37px] items-center justify-between text-small font-bold tracking-[-0.012em] hover:text-brand-700"
              >
                {service.name}
                <ChevronRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="px-1 pb-1 md:px-0 md:pr-3 md:pt-4">
        <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3.5 md:pb-5">
          <h2 className="text-[18px] font-bold leading-tight tracking-[-0.032em] md:text-[21px]">Upcoming categories</h2>
          <span className="rounded-[8px] bg-neutral-50 px-2.5 py-1 text-[12px] font-bold text-neutral-600">
            Coming soon
          </span>
        </div>
        {/* Two columns on phones: the first group is long, so the other two share the second one. */}
        <div className="mt-4 grid grid-cols-2 gap-x-3 md:mt-6 md:grid-cols-[1.03fr_1.1fr_1fr] md:gap-x-4">
          {upcomingCategories.map(({ title, items }, i) => (
            <div key={title} className={i === 0 ? "row-span-2 md:row-span-1" : i === 2 ? "mt-3 md:mt-0" : ""}>
              <h3 className={EYEBROW}>{title}</h3>
              <ul className="mt-1.5 md:mt-2.5">
                {items.map(({ slug, name, Icon }) => (
                  <li key={slug}>
                    <Link
                      to={`/categories/${slug}`}
                      onClick={onNavigate}
                      className="flex min-h-[44px] items-center gap-2 text-[13px] text-neutral-600 hover:text-brand-700 md:gap-3 md:text-[15px]"
                    >
                      <Icon size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProsMenu({ onNavigate }) {
  return (
    <div className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
      <div className="pt-2.5 md:py-2.5">
        <p className={`mx-3 mb-2 ${EYEBROW}`}>Your workspace</p>
        <ul>
          {workspaceLinks.map(({ to, label, description, Icon }) => (
            <li key={to}>
              <Link to={to} onClick={onNavigate} className="flex items-center gap-4 rounded-md px-2.5 py-3.5 hover:bg-neutral-25">
                <Icon size={22} className="shrink-0 text-brand-700" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block text-[15px] font-bold tracking-[-0.012em]">{label}</span>
                  <span className="mt-0.5 block text-caption font-normal text-neutral-500 md:text-small">{description}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-start justify-center rounded-[15px] bg-brand-100 p-5 md:p-6">
        <p className={EYEBROW}>New to Neatlyfy?</p>
        <h2 className="mt-2.5 text-[25px] font-bold leading-[1.1] tracking-[-0.045em] md:text-[32px]">
          Find work
          <br />
          near you.
        </h2>
        <p className="mb-5 mt-3 text-[15px] text-[#264d40]">Choose your services and the areas you cover.</p>
        <Button as={Link} to="/become-a-pro" onClick={onNavigate}>
          Become a pro
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
