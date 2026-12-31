const TONES = [
  "bg-[#dff5eb] text-[#087354]",
  "bg-[#e3edff] text-[#365890]",
  "bg-[#ffebd8] text-[#914e27]",
  "bg-[#eee9fc] text-[#594695]",
  "bg-[#e7edef] text-[#334647]",
];

// Initials on a tone taken from the name, so a customer keeps the same color on
// every screen. Decorative: the name is always written beside it.
export default function CustomerAvatar({ name, className = "h-10 w-10 text-[13px]" }) {
  const words = name.trim().split(/\s+/);
  const initials = [...new Set([words[0], words[words.length - 1]])].map((w) => w.charAt(0).toUpperCase()).join("");
  const tone = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % TONES.length;
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 select-none items-center justify-center rounded-full font-bold ${TONES[tone]} ${className}`}
    >
      {initials}
    </span>
  );
}
