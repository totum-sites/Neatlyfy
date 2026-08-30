import Card from "../shared/Card";

// Metric tile for ProDashboard. `value` is pre-formatted by the caller
// (formatCurrency for money, a plain number/string otherwise).
export default function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-caption uppercase tracking-widest text-neutral-500">{label}</p>
        {Icon && <Icon size={18} className="text-teal-600" aria-hidden="true" />}
      </div>
      <p className="text-h2 text-neutral-900">{value}</p>
      {hint && <p className="text-small text-neutral-600">{hint}</p>}
    </Card>
  );
}
