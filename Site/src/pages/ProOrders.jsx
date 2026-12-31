import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import ProNav from "../components/pro/ProNav";
import StatusBadge from "../components/pro/StatusBadge";
import { get } from "../lib/localStorage";
import { formatCurrency, formatDate } from "../lib/format";
import { parseDate } from "../lib/date";
import { cleaningServices } from "../data/cleaningServices";
import { ORDER_STATUSES } from "../lib/erpSeed";

const STATUS_LABELS = {
  scheduled: "Scheduled",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

function serviceName(slug) {
  return cleaningServices.find((s) => s.slug === slug)?.name || slug;
}

export default function ProOrders() {
  const [orders] = useState(() => get("orders", []));
  const [filter, setFilter] = useState("all");

  const visible = (filter === "all" ? orders : orders.filter((o) => o.status === filter))
    .slice()
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  return (
    <Container className="py-section-md">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-eyebrow uppercase text-neutral-500">Pro workspace</p>
          <h1 className="mt-3 text-h2 text-neutral-900">Orders</h1>
        </div>
        <Button as={Link} to="/pro/orders/new">
          <Plus size={16} /> New order
        </Button>
      </div>

      <div className="mt-8">
        <ProNav />
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {["all", ...ORDER_STATUSES].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full border px-4 py-2 text-small font-semibold transition-colors duration-instant ${
              filter === f
                ? "border-brand-700 bg-brand-50 text-brand-700"
                : "border-hairline text-neutral-600 hover:border-hairline-strong"
            }`}
          >
            {f === "all" ? "All" : STATUS_LABELS[f]}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <Card className="mt-6 text-center">
          <p className="text-body text-neutral-600">No orders in this filter yet.</p>
          <Button as={Link} to="/pro/orders/new" size="sm" className="mt-4">
            Create your first order
          </Button>
        </Card>
      ) : (
        <>
          <div className="mt-6 hidden overflow-x-auto rounded-lg border border-hairline md:block">
            <table className="w-full text-left text-small">
              <thead className="bg-neutral-50 font-mono text-eyebrow uppercase text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-neutral-0">
                {visible.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-semibold text-neutral-900">{order.customerName}</td>
                    <td className="px-4 py-3 text-neutral-700">{serviceName(order.service)}</td>
                    <td className="px-4 py-3 text-neutral-700">{formatDate(order.date)}</td>
                    <td className="px-4 py-3 text-neutral-700">{formatCurrency(order.price)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/pro/orders/${order.id}`} className="font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-4 md:hidden">
            {visible.map((order) => (
              <Card key={order.id} as={Link} to={`/pro/orders/${order.id}`} className="block">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-h4 text-neutral-900">{order.customerName}</p>
                    <p className="mt-1 text-small text-neutral-600">
                      {serviceName(order.service)} · {order.neighborhood}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="mt-3 flex items-center justify-between text-small text-neutral-700">
                  <span>{formatDate(order.date)}</span>
                  <span className="font-semibold">{formatCurrency(order.price)}</span>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </Container>
  );
}
