import { NavLink } from "react-router-dom";
import { LayoutDashboard, Inbox, ClipboardList, Sparkles } from "lucide-react";

// Sub-navigation for every /pro/* page. composition-map.md explicitly marks
// the ERP side ("Pro inbox, créditos, budget") as "fora do escopo atual" —
// no approved mockup constrains this, so it's built fresh from the design
// tokens, matching the tab pattern already used for Catalog's unit filter.
const TABS = [
  { to: "/pro", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/pro/leads", label: "Leads", icon: Inbox },
  { to: "/pro/orders", label: "Orders", icon: ClipboardList },
  { to: "/pro/premium", label: "Premium", icon: Sparkles },
];

export default function ProNav() {
  return (
    <nav aria-label="Pro workspace" className="flex gap-1 overflow-x-auto border-b border-neutral-200">
      {TABS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex shrink-0 items-center gap-2 border-b-emphasis px-4 py-3 text-small font-semibold transition-colors duration-instant ${
              isActive
                ? "border-teal-700 text-teal-700"
                : "border-transparent text-neutral-600 hover:text-neutral-900"
            }`
          }
        >
          <Icon size={16} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
