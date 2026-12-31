import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Pencil, Trash2, ArrowLeft } from "lucide-react";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import ProNav from "../components/pro/ProNav";
import StatusBadge from "../components/pro/StatusBadge";
import { get, set } from "../lib/localStorage";
import { formatCurrency, formatDate } from "../lib/format";
import { cleaningServices } from "../data/cleaningServices";
import { market } from "../data/market";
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

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState(() => get("orders", []));
  const order = orders.find((o) => o.id === id);

  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [form, setForm] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  function startEdit() {
    setForm({ ...order, price: String(order.price) });
    setFormErrors({});
    setEditing(true);
  }

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function saveEdit(e) {
    e.preventDefault();
    const next = {};
    if (!form.customerName.trim()) next.customerName = "Customer name is required.";
    if (!form.date) next.date = "Date is required.";
    if (!form.price || Number(form.price) <= 0) next.price = "Enter a price greater than $0.";
    setFormErrors(next);
    if (Object.keys(next).length > 0) return;

    const updated = orders.map((o) =>
      o.id === id
        ? {
            ...o,
            ...form,
            customerName: form.customerName.trim(),
            price: Number(form.price),
            notes: (form.notes || "").trim(),
          }
        : o
    );
    setOrders(updated);
    set("orders", updated);
    setEditing(false);
    toast.success("Order updated");
  }

  function handleDelete() {
    const updated = orders.filter((o) => o.id !== id);
    set("orders", updated);
    toast.success("Order deleted");
    navigate("/pro/orders");
  }

  if (!order) {
    return (
      <Container className="py-section-md">
        <p className="font-mono text-eyebrow uppercase text-neutral-500">Pro workspace</p>
        <h1 className="mt-3 text-h2 text-neutral-900">Order not found</h1>
        <p className="mt-4 max-w-prose68 text-body text-neutral-600">
          There's no order with id "{id}" in this browser. It may already have been deleted, or the link is wrong.
        </p>
        <Button as={Link} to="/pro/orders" variant="outline" className="mt-6">
          <ArrowLeft size={16} /> Back to orders
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-section-md">
      <Link
        to="/pro/orders"
        className="inline-flex items-center gap-1 text-small font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
      >
        <ArrowLeft size={14} /> Back to orders
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-eyebrow uppercase text-neutral-500">Order {order.id}</p>
          <h1 className="mt-1 text-h2 text-neutral-900">{order.customerName}</h1>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-8">
        <ProNav />
      </div>

      <Card className="mt-8 max-w-2xl">
        {!editing ? (
          <>
            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Service</dt>
                <dd className="mt-1 text-body text-neutral-900">{serviceName(order.service)}</dd>
              </div>
              <div>
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Neighborhood</dt>
                <dd className="mt-1 text-body text-neutral-900">{order.neighborhood}</dd>
              </div>
              <div>
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Date</dt>
                <dd className="mt-1 text-body text-neutral-900">{formatDate(order.date)}</dd>
              </div>
              <div>
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Price</dt>
                <dd className="mt-1 text-body text-neutral-900">{formatCurrency(order.price)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Notes</dt>
                <dd className="mt-1 text-body text-neutral-700">{order.notes || "No notes"}</dd>
              </div>
              <div>
                <dt className="font-mono text-eyebrow uppercase text-neutral-500">Created</dt>
                <dd className="mt-1 text-small text-neutral-600">{formatDate(order.createdAt)}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button size="sm" variant="outline" onClick={startEdit}>
                <Pencil size={14} /> Edit
              </Button>
              {!confirmDelete ? (
                <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(true)}>
                  <Trash2 size={14} /> Delete
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-danger/30 bg-danger/5 px-3 py-2">
                  <span className="text-small text-neutral-800">Delete this order?</span>
                  <Button size="sm" variant="danger" onClick={handleDelete}>
                    Yes, delete
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(false)}>
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <form onSubmit={saveEdit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-small font-semibold text-neutral-800">Customer name</span>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => update("customerName", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong px-3 text-body focus:border-brand-700 focus:outline-none"
                />
                {formErrors.customerName && <span className="text-small text-danger">{formErrors.customerName}</span>}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-small font-semibold text-neutral-800">Service</span>
                <select
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong bg-neutral-0 px-3 text-body focus:border-brand-700 focus:outline-none"
                >
                  {cleaningServices.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-small font-semibold text-neutral-800">Neighborhood</span>
                <select
                  value={form.neighborhood}
                  onChange={(e) => update("neighborhood", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong bg-neutral-0 px-3 text-body focus:border-brand-700 focus:outline-none"
                >
                  {market.neighborhoods.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-small font-semibold text-neutral-800">Date</span>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong px-3 text-body focus:border-brand-700 focus:outline-none"
                />
                {formErrors.date && <span className="text-small text-danger">{formErrors.date}</span>}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-small font-semibold text-neutral-800">Price (USD)</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong px-3 text-body focus:border-brand-700 focus:outline-none"
                />
                {formErrors.price && <span className="text-small text-danger">{formErrors.price}</span>}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-small font-semibold text-neutral-800">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                  className="h-tap rounded-full border border-hairline-strong bg-neutral-0 px-3 text-body focus:border-brand-700 focus:outline-none"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-small font-semibold text-neutral-800">Notes</span>
                <textarea
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  rows={3}
                  className="rounded-lg border border-hairline-strong px-3 py-2 text-body focus:border-brand-700 focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" size="sm">
                Save changes
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Card>
    </Container>
  );
}
