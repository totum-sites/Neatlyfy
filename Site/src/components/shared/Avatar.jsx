// Initials avatar. The two brand tones alternate by pro id.
export default function Avatar({ pro, className = "" }) {
  const words = pro.name.split(" ");
  const initials = words[0][0] + words[words.length - 1][0];
  return (
    <span
      role="img"
      aria-label={`${pro.name}, ${pro.business}`}
      className={`flex shrink-0 select-none items-center justify-center rounded-full leading-none text-neutral-0 ${
        pro.id % 2 ? "bg-brand-700" : "bg-brand-900"
      } ${className}`}
    >
      {initials}
    </span>
  );
}
