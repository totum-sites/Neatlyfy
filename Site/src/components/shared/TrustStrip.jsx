import { ShieldCheck, Clock3, Wallet } from "lucide-react";
import Container from "./Container";

// Service promises, not results. The 48 hours come from spec/seed-data.json
// (`verificationSla`). No invented aggregate stats here (CI-01).
const ITEMS = [
  { Icon: ShieldCheck, label: "Background-checked pros" },
  { Icon: Clock3, label: "Verified within 48 hours" },
  { Icon: Wallet, label: "Free to request a quote" },
];

export default function TrustStrip() {
  return (
    <Container>
      <ul className="flex items-start justify-between gap-2 border-b border-hairline py-6 sm:items-center sm:gap-5 sm:py-8 lg:px-[5%]">
        {ITEMS.map(({ Icon, label }) => (
          <li
            key={label}
            className="flex w-1/3 flex-col items-center gap-2 text-center text-[12px] font-bold leading-[1.4] sm:w-auto sm:flex-row sm:gap-3 sm:text-left sm:text-[15px]"
          >
            <Icon size={23} className="shrink-0 text-brand-600" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </Container>
  );
}
