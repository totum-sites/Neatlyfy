// Shared pill for both lead statuses (new/contacted/won/lost) and order
// statuses (scheduled/in_progress/completed/cancelled) — the two sets never
// collide, so one map + one component covers ProInbox, ProOrders, and
// OrderDetail.
const STYLES = {
  new: "bg-brand-50 text-brand-700",
  contacted: "bg-warning/10 text-warning",
  won: "bg-success/10 text-success",
  lost: "bg-neutral-100 text-neutral-600",
  scheduled: "bg-brand-50 text-brand-700",
  in_progress: "bg-warning/10 text-warning",
  completed: "bg-success/10 text-success",
  cancelled: "bg-danger/10 text-danger",
};

const LABELS = {
  new: "New",
  contacted: "Contacted",
  won: "Won",
  lost: "Lost",
  scheduled: "Scheduled",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-caption font-semibold ${
        STYLES[status] || "bg-neutral-100 text-neutral-600"
      }`}
    >
      {LABELS[status] || status}
    </span>
  );
}
