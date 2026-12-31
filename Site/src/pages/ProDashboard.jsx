import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ChevronRight, ClipboardCheck, DollarSign, Inbox, Plus } from "lucide-react";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import CustomerAvatar from "../components/pro/CustomerAvatar";
import ProHeader from "../components/pro/ProHeader";
import RevenueChart from "../components/pro/RevenueChart";
import StatusBadge from "../components/pro/StatusBadge";
import { market } from "../data/market";
import { serviceName } from "../data/cleaningServices";
import { currentPro } from "../data/currentPro";
import { parseDate } from "../lib/date";
import { formatCurrency, formatShortDate } from "../lib/format";
import { upcomingOrders } from "../lib/orders";
import { useStoredList } from "../lib/useStored";

// Illustrative months before the current one: this prototype has no order
// history. The chart itself says so.
const SYNTHETIC_MONTHS = [
  { revenue: 1450, orders: 5 },
  { revenue: 1680, orders: 6 },
  { revenue: 1290, orders: 4 },
  { revenue: 1975, orders: 7 },
  { revenue: 1540, orders: 6 },
];

const month = new Intl.DateTimeFormat("en-US", { month: "short" });
const longDate = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

// The last month is live: creating, editing or deleting an order moves it.
function monthlySeries(orders, now) {
  const inMonth = orders.filter((o) => {
    const date = parseDate(o.date);
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  });
  const revenue = inMonth
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + Number(o.price || 0), 0);

  return [...SYNTHETIC_MONTHS, { revenue, orders: inMonth.length, live: true }].map((data, i, all) => ({
    ...data,
    label: month.format(new Date(now.getFullYear(), now.getMonth() - (all.length - 1 - i), 1)),
  }));
}

function Stat({ label, value, hint, Icon, dark = false }) {
  return (
    <div className={`rounded-lg border p-4 sm:p-5 ${dark ? "border-forest bg-forest text-neutral-0" : "border-hairline bg-neutral-0"}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-bold tracking-[-0.012em] sm:text-[15px]">{label}</p>
        <Icon size={18} className={`shrink-0 ${dark ? "text-[#80e5bf]" : "text-brand-600"}`} aria-hidden="true" />
      </div>
      <p className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.045em] sm:text-[34px]">{value}</p>
      <p className={`mt-1 text-[12px] sm:text-[13px] ${dark ? "text-[#80e5bf]" : "text-neutral-500"}`}>{hint}</p>
    </div>
  );
}

function PanelTitle({ title, to }) {
  return (
    <div className="flex min-h-[44px] items-center justify-between gap-3 border-b border-hairline pb-3">
      <h2 className="text-[20px] font-bold leading-tight tracking-[-0.032em]">{title}</h2>
      <Link to={to} className="inline-flex min-h-[44px] items-center gap-2 text-small font-bold text-brand-700 hover:underline">
        View all
        <span className="sr-only"> {title.toLowerCase()}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function ProDashboard() {
  const [leads] = useStoredList("leads");
  const [orders] = useStoredList("orders");
  const [range, setRange] = useState(6);

  const now = new Date();
  const months = monthlySeries(orders, now);
  const newLeads = leads.filter((l) => l.status === "new").length;
  const recentLeads = [...leads].sort((a, b) => new Date(b.receivedAt) - new Date(a.receivedAt)).slice(0, 3);
  const upcoming = upcomingOrders(orders).slice(0, 3);

  return (
    <>
      <Seo
        title="Pro dashboard"
        description="Leads, orders, and revenue for your Neatlyfy pro account."
        path="/pro"
        noindex
      />

      <ProHeader
        title={`Welcome back, ${currentPro.name.split(" ")[0]}`}
        action={
          <Button as={Link} to="/pro/orders/new">
            <Plus size={17} aria-hidden="true" />
            New order
          </Button>
        }
      >
        {longDate.format(now)} · {currentPro.city}, {market.state}
      </ProHeader>

      <div className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 lg:grid-cols-4 lg:gap-4">
        <Stat dark label="Revenue" value={formatCurrency(months.at(-1).revenue)} hint="This month" Icon={DollarSign} />
        <Stat label="Leads received" value={leads.length} hint={`${newLeads} new`} Icon={Inbox} />
        <Stat
          label="Active orders"
          value={orders.filter((o) => o.status === "scheduled" || o.status === "in_progress").length}
          hint="Scheduled or in progress"
          Icon={CalendarDays}
        />
        <Stat
          label="Completed"
          value={orders.filter((o) => o.status === "completed").length}
          hint="All time"
          Icon={ClipboardCheck}
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.82fr_1fr]">
        <Card className="min-w-0 !p-4 sm:!p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-bold leading-tight tracking-[-0.032em]">Revenue &amp; orders</h2>
            <select
              aria-label="Period"
              value={range}
              onChange={(event) => setRange(Number(event.target.value))}
              className="h-[44px] rounded-[10px] border border-hairline-strong bg-neutral-0 px-3 text-small focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              <option value={6}>Last 6 months</option>
              <option value={3}>Last 3 months</option>
            </select>
          </div>
          <RevenueChart months={months.slice(-range)} />
        </Card>

        <Card className="flex flex-col !p-4 sm:!p-6">
          <PanelTitle title="Upcoming orders" to="/pro/orders" />
          {upcoming.length === 0 ? (
            <p className="py-6 text-small text-neutral-600">No upcoming orders.</p>
          ) : (
            <ul className="divide-y divide-hairline">
              {upcoming.map((order) => {
                const date = parseDate(order.date);
                return (
                  <li key={order.id}>
                    <Link to={`/pro/orders/${order.id}`} className="group flex items-center gap-4 py-5">
                      <span className="flex h-14 w-[54px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[#e7f8f1] font-bold text-[#075c46]">
                        <span className="text-[11px] uppercase leading-none tracking-[0.115em]">{month.format(date)}</span>
                        <span className="mt-1 text-[20px] leading-none">{String(date.getDate()).padStart(2, "0")}</span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold tracking-[-0.012em] group-hover:text-brand-700">
                          {order.customerName}
                        </span>
                        <span className="block text-small text-neutral-500">{serviceName(order.service)}</span>
                      </span>
                      <ChevronRight size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <Button as={Link} to="/pro/orders/new" variant="outline" className="mt-auto w-full">
            <Plus size={16} aria-hidden="true" />
            Schedule order
          </Button>
        </Card>
      </div>

      <Card className="mt-4 !p-4 sm:!p-6">
        <PanelTitle title="Recent leads" to="/pro/leads" />
        {recentLeads.length === 0 ? (
          <p className="pt-6 text-small text-neutral-600">No leads yet.</p>
        ) : (
          <ul className="-mb-3 divide-y divide-hairline">
            {recentLeads.map((lead) => (
              <li key={lead.id}>
                <Link
                  to={`/pro/leads?lead=${lead.id}`}
                  className="group grid grid-cols-[40px_1fr_auto] items-center gap-x-3 py-3.5 text-small lg:grid-cols-[40px_1.1fr_1.2fr_1fr_130px_70px_18px]"
                >
                  <CustomerAvatar name={lead.customerName} />
                  <span className="min-w-0">
                    <span className="block font-bold group-hover:text-brand-700">{lead.customerName}</span>
                    <span className="block truncate text-neutral-500 lg:hidden">{serviceName(lead.service)}</span>
                  </span>
                  <span className="hidden text-neutral-500 lg:block">{serviceName(lead.service)}</span>
                  <span className="hidden text-neutral-500 lg:block">{lead.city}</span>
                  <span>
                    <StatusBadge status={lead.status} />
                  </span>
                  <span className="hidden text-neutral-500 lg:block">{formatShortDate(lead.receivedAt)}</span>
                  <ChevronRight size={16} className="hidden text-neutral-500 lg:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
