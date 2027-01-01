import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import FilterTabs from "../components/pro/FilterTabs";
import ProHeader from "../components/pro/ProHeader";
import StatusBadge from "../components/pro/StatusBadge";
import { useStoredList } from "../lib/useStored";
import { formatCurrency, formatDate } from "../lib/format";
import { parseDate } from "../lib/date";
import { serviceName } from "../data/cleaningServices";
import { ORDER_STATUSES } from "../lib/erpSeed";

export default function ProOrders() {
  const [orders] = useStoredList("orders");
  const [filter, setFilter] = useState("all");

  const visible = (filter === "all" ? orders : orders.filter((o) => o.status === filter))
    .slice()
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  return (
    <>
      <ProHeader
        title="Orders"
        action={
          <Button as={Link} to="/pro/orders/new">
            <Plus size={17} aria-hidden="true" /> New order
          </Button>
        }
      >
        Scheduled, in progress and finished jobs.
      </ProHeader>

      <FilterTabs label="Filter orders" items={orders} statuses={ORDER_STATUSES} value={filter} onChange={setFilter} />

      {visible.length === 0 ? (
        <Card className="mt-6 text-center">
          <p className="text-body text-neutral-600">No orders in this filter yet.</p>
          <Button as={Link} to="/pro/orders/new" size="sm" className="mt-4">
            Create your first order
          </Button>
        </Card>
      ) : (
        <>
          <div className="mt-5 hidden overflow-x-auto rounded-lg border border-hairline bg-neutral-0 md:block">
            <table className="w-full text-left text-small">
              <thead className="border-b border-hairline text-neutral-600">
                <tr>
                  <th className="px-5 py-3.5 font-normal">Customer</th>
                  <th className="px-5 py-3.5 font-normal">Service</th>
                  <th className="px-5 py-3.5 font-normal">Date</th>
                  <th className="px-5 py-3.5 font-normal">Price</th>
                  <th className="px-5 py-3.5 font-normal">Status</th>
                  <th className="px-5 py-4"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-neutral-0">
                {visible.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="px-5 py-4 font-semibold text-neutral-900">{order.customerName}</td>
                    <td className="px-5 py-4 text-neutral-700">{serviceName(order.service)}</td>
                    <td className="px-5 py-4 text-neutral-700">{formatDate(order.date)}</td>
                    <td className="px-5 py-4 text-neutral-700">{formatCurrency(order.price)}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link to={`/pro/orders/${order.id}`} className="-my-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-end font-bold text-brand-700 hover:underline">
                        View<span className="sr-only"> order for {order.customerName}</span>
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
                      {serviceName(order.service)} · {order.city}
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
    </>
  );
}
