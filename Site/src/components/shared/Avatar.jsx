import { proPhotos } from "../../lib/photos";

// Portrait when the sample pro has one, initials otherwise. The two brand tones
// alternate by pro id. `decorative` is for places where the name is right beside.
export default function Avatar({ pro, className = "", decorative = false }) {
  const label = decorative ? "" : `${pro.name}, ${pro.business}`;
  const photo = proPhotos[pro.slug];
  if (photo) {
    return (
      <img
        src={photo}
        alt={label}
        width="192"
        height="192"
        loading="lazy"
        decoding="async"
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }

  const words = pro.name.split(" ");
  const initials = words[0][0] + words[words.length - 1][0];
  return (
    <span
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
      className={`flex shrink-0 select-none items-center justify-center rounded-full font-bold leading-none text-neutral-0 ${
        pro.id % 2 ? "bg-brand-700" : "bg-brand-900"
      } ${className}`}
    >
      {initials}
    </span>
  );
}
