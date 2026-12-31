import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Photo from "./Photo";
import { servicePhotos } from "../../lib/photos";
import { formatPriceFrom } from "../../lib/format";

// Photo card of a service. Goes straight to the request with it picked.
export default function ServiceCard({ service }) {
  const [from, price] = formatPriceFrom(service.priceFrom, service.unit).split(" ");
  return (
    <Link to={`/request?service=${service.slug}`} className="group block rounded-lg">
      <span className="relative block overflow-hidden rounded-lg">
        <Photo
          photo={servicePhotos[service.slug]}
          sizes="(min-width: 1200px) 294px, 43vw"
          alt=""
          className="aspect-square w-full object-cover transition-transform duration-slow group-hover:scale-105 sm:aspect-[1.35]"
        />
        <span className="absolute bottom-2 right-2 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-neutral-0 sm:bottom-4 sm:right-4 sm:h-[38px] sm:w-[38px]">
          <ArrowUpRight className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
        </span>
      </span>
      <h3 className="mt-3 text-[17px] font-bold leading-[1.15] tracking-[-0.032em] group-hover:text-brand-700 sm:mt-[18px] sm:text-[20px]">
        {service.name}
      </h3>
      <p className="mt-1.5 text-small text-neutral-500 sm:text-body">
        {from} <b className="text-neutral-900">{price}</b>
      </p>
    </Link>
  );
}
