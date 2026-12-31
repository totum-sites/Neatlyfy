import { STATUS_LABELS } from "../../lib/erpSeed";

// "All 5 · New 2 · ..." over a list whose items have a `status`.
export default function FilterTabs({ label, items, statuses, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="mt-6 flex flex-wrap gap-1 md:mt-8">
      {["all", ...statuses].map((status) => (
        <button
          key={status}
          type="button"
          aria-pressed={value === status}
          onClick={() => onChange(status)}
          className={`min-h-[44px] rounded-[10px] px-2.5 text-[13px] font-bold tracking-[-0.012em] transition-colors duration-fast sm:px-4 sm:text-small ${
            value === status ? "bg-forest text-neutral-0" : "text-neutral-600 hover:bg-brand-50 hover:text-neutral-900"
          }`}
        >
          {status === "all" ? "All" : STATUS_LABELS[status]}
          <span className="ml-1.5 text-[12px] font-normal">
            {status === "all" ? items.length : items.filter((item) => item.status === status).length}
          </span>
        </button>
      ))}
    </div>
  );
}
