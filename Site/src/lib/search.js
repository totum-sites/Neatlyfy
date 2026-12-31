import { categories } from "../data/categories.js";
import { cleaningServices } from "../data/cleaningServices.js";
import { isZip } from "../data/areas.js";

// Where the home search goes. An exact service name opens the request with it
// picked. A category that is not live opens its own page, instead of a cleaning
// form that cannot help. Anything else is carried as the job description.
export function searchTarget(query, zip) {
  const text = query.trim().toLowerCase();
  const params = new URLSearchParams();

  const service = cleaningServices.find((s) => s.name.toLowerCase() === text);
  if (service) {
    params.set("service", service.slug);
  } else if (text) {
    const soon = categories.find((c) => c.status !== "active" && text.includes(c.name.toLowerCase()));
    if (soon) return `/categories/${soon.slug}`;
    params.set("q", query.trim());
  }
  if (isZip(zip)) params.set("zip", zip);

  const search = params.toString();
  return search ? `/request?${search}` : "/request";
}
