import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Inbox, ClipboardCheck, ClipboardList, DollarSign, ArrowRight } from "lucide-react";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import ProNav from "../components/pro/ProNav";
import StatCard from "../components/pro/StatCard";
import { get } from "../lib/localStorage";
import { formatCurrency, formatDate } from "../lib/format";
import { cleaningServices } from "../data/cleaningServices";
import { pros } from "../data/pros";

// Single simulated logged-in pro for this MVP (no auth) — see
// src/lib/erpSeed.js for why Sofia Reyes.
const CURRENT_PRO = pros.find((p) => p.slug === "sofia-reyes");

function serviceName(slug) {
  return cleaningServices.find((s) => s.slug === slug)?.name || slug;
}

// Illustrative revenue/orders for the 5 months before the current one — this
// MVP has no real order history. Kept in the same scale as CURRENT_PRO's
// jobsDone (340 jobs since 2021) so the chart reads as plausible, not
// invented "prova social": it's a mock ERP demo, not a public metric.
const SYNTHETIC_MONTHS = [
  { revenue: 1450, orders: 5 },
  { revenue: 1680, orders: 6 },
  { revenue: 1290, orders: 4 },
  { revenue: 1975, orders: 7 },
  { revenue: 1540, orders: 6 },
];

const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });

// The last bar/point is NOT synthetic: it's computed live from
// `neatlyfy:orders`, so creating, editing, or deleting an order moves it.
function buildMonthlySeries(orders) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - (5 - i), 1));

  return months.map((d, idx) => {
    const isCurrent = idx === months.length - 1;
    if (!isCurrent) {
      return { label: monthFormatter.format(d), ...SYNTHETIC_MONTHS[idx] };
    }
    const inMonth = orders.filter((o) => {
      const od = new Date(o.date);
      return od.getFullYear() === d.getFullYear() && od.getMonth() === d.getMonth();
    });
    const revenue = inMonth
      .filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + Number(o.price || 0), 0);
    return { label: monthFormatter.format(d), revenue, orders: inMonth.length };
  });
}

export default function ProDashboard() {
  const leads = get("leads", []);
  const orders = get("orders", []);

  const stats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status === "scheduled" || o.status === "in_progress").length;
    const completedOrders = orders.filter((o) => o.status === "completed").length;
    const now = new Date();
    const revenueThisMonth = orders
      .filter((o) => o.status === "completed")
      .filter((o) => {
        const od = new Date(o.date);
        return od.getFullYear() === now.getFullYear() && od.getMonth() === now.getMonth();
      })
      .reduce((sum, o) => sum + Number(o.price || 0), 0);
    return { leadsReceived: leads.length, activeOrders, completedOrders, revenueThisMonth };
  }, [leads, orders]);

  const chartData = useMemo(() => buildMonthlySeries(orders), [orders]);

  const recentLeads = leads
    .slice()
    .sort((a, b) => new Date(b.receivedAt) - new Date(a.receivedAt))
    .slice(0, 3);
  const upcomingOrders = orders
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  return (
    <Container className="py-section-md">
      {/* noindex — this is the pro's private workspace (no real auth in this
          MVP, but it's still not a page meant to rank in search). Every
          other /pro/* screen inherits the same intent but is outside Fase 6's
          explicit Seo scope, so only this one carries the tag for now; see
          AUTOLOOP_LOG.md. */}
      <Seo
        title="Pro dashboard"
        description="Leads, orders, and revenue for your Neatlyfy pro account."
        path="/pro"
        noindex
      />

      <p className="text-eyebrow uppercase tracking-widest text-teal-700">Pro workspace</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h2 text-neutral-900">Welcome back, {CURRENT_PRO?.name.split(" ")[0] || "Pro"}</h1>
          <p className="mt-2 text-body text-neutral-600">
            {CURRENT_PRO?.business} · {CURRENT_PRO?.neighborhood}
          </p>
        </div>
        <Button as={Link} to="/pro/orders/new">
          New order
        </Button>
      </div>

      <div className="mt-8">
        <ProNav />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Leads received" value={stats.leadsReceived} hint="All time" icon={Inbox} />
        <StatCard
          label="Active orders"
          value={stats.activeOrders}
          hint="Scheduled + in progress"
          icon={ClipboardList}
        />
        <StatCard label="Completed orders" value={stats.completedOrders} hint="All time" icon={ClipboardCheck} />
        <StatCard
          label="Revenue this month"
          value={formatCurrency(stats.revenueThisMonth)}
          hint="Completed orders only"
          icon={DollarSign}
        />
      </div>

      <Card className="mt-8">
        <h2 className="text-h4 text-neutral-900">Revenue &amp; orders, last 6 months</h2>
        <p className="mt-1 text-small text-neutral-600">
          This month is live from your orders below. Earlier months are illustrative for this preview.
        </p>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid stroke="#E2E7E6" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#5C6B6E" }} axisLine={{ stroke: "#E2E7E6" }} tickLine={false} />
              <YAxis
                yAxisId="revenue"
                tick={{ fontSize: 12, fill: "#5C6B6E" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <YAxis
                yAxisId="orders"
                orientation="right"
                allowDecimals={false}
                tick={{ fontSize: 12, fill: "#5C6B6E" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value, name) => [name === "Revenue" ? formatCurrency(value) : value, name]}
                contentStyle={{ borderRadius: 8, borderColor: "#E2E7E6", fontSize: 13 }}
              />
              <Legend wrapperStyle={{ fontSize: 13 }} />
              <Bar yAxisId="revenue" dataKey="revenue" name="Revenue" fill="#88DCD4" radius={[4, 4, 0, 0]} />
              <Line
                yAxisId="orders"
                type="monotone"
                dataKey="orders"
                name="Orders"
                stroke="#057267"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-h4 text-neutral-900">Recent leads</h2>
            <Link
              to="/pro/leads"
              className="inline-flex items-center gap-1 text-small font-semibold text-teal-700 hover:underline"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <p className="mt-4 text-small text-neutral-600">No leads yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-neutral-200">
              {recentLeads.map((lead) => (
                <li key={lead.id} className="flex items-center justify-between gap-3 py-3 text-small">
                  <span className="min-w-0 truncate text-neutral-900">
                    {lead.customerName} · {serviceName(lead.service)}
                  </span>
                  <span className="shrink-0 text-neutral-600">{formatDate(lead.receivedAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-h4 text-neutral-900">Upcoming orders</h2>
            <Link
              to="/pro/orders"
              className="inline-flex items-center gap-1 text-small font-semibold text-teal-700 hover:underline"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {upcomingOrders.length === 0 ? (
            <p className="mt-4 text-small text-neutral-600">No orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-neutral-200">
              {upcomingOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3 py-3 text-small">
                  <span className="min-w-0 truncate text-neutral-900">
                    {order.customerName} · {serviceName(order.service)}
                  </span>
                  <span className="shrink-0 text-neutral-600">{formatDate(order.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </Container>
  );
}
