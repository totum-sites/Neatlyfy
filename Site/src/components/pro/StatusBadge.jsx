import { STATUS_LABELS } from "../../lib/erpSeed";

// Leads (new/contacted/won/lost) and orders share the four tones.
const TONES = {
  new: "bg-status-new text-status-new-fg",
  contacted: "bg-status-contacted text-status-contacted-fg",
  won: "bg-status-won text-status-won-fg",
  lost: "bg-status-lost text-status-lost-fg",
};
const ORDER_TONES = { scheduled: "won", in_progress: "contacted", completed: "new", cancelled: "lost" };

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-[12px] font-bold leading-[1.5] ${
        TONES[ORDER_TONES[status] ?? status] ?? TONES.lost
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {STATUS_LABELS[status] || status}
    </span>
  );
}
