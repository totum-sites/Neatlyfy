import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import ProNav from "../components/pro/ProNav";
import { get, set } from "../lib/localStorage";
import { cleaningServices } from "../data/cleaningServices";
import { market } from "../data/market";
import { ORDER_STATUSES } from "../lib/erpSeed";

const STATUS_LABELS = {
  scheduled: "Scheduled",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

// Reads `?customer=&service=&neighborhood=` so ProInbox's "Create order" on
// a won lead can hand off straight into a pre-filled form — no localStorage
// coupling needed for that, the URL is the interface.
export default function OrderNew() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialService =
    searchParams.get("service") && cleaningServices.some((s) => s.slug === searchParams.get("service"))
      ? searchParams.get("service")
      : cleaningServices[0].slug;

  const [form, setForm] = useState({
    customerName: searchParams.get("customer") || "",
    service: initialService,
    neighborhood: searchParams.get("neighborhood") || market.neighborhoods[0],
    date: todayIso(),
    price: cleaningServices.find((s) => s.slug === initialService)?.priceFrom ?? "",
    status: "scheduled",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleServiceChange(slug) {
    const svc = cleaningServices.find((s) => s.slug === slug);
    setForm((f) => ({ ...f, service: slug, price: svc?.priceFrom ?? f.price }));
  }

  function validate() {
    const next = {};
    if (!form.customerName.trim()) next.customerName = "Customer name is required.";
    if (!form.date) next.date = "Date is required.";
    if (!form.price || Number(form.price) <= 0) next.price = "Enter a price greater than $0.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const orders = get("orders", []);
    const newOrder = {
      id: `OS-${Date.now()}`,
      customerName: form.customerName.trim(),
      service: form.service,
      neighborhood: form.neighborhood,
      date: form.date,
      price: Number(form.price),
      status: form.status,
      notes: form.notes.trim(),
      createdAt: new Date().toISOString(),
    };
    set("orders", [newOrder, ...orders]);
    toast.success("Order created");
    navigate(`/pro/orders/${newOrder.id}`);
  }

  return (
    <Container className="py-section-md">
      <p className="font-mono text-eyebrow uppercase text-neutral-500">Pro workspace</p>
      <h1 className="mt-3 text-h2 text-neutral-900">New order</h1>
      <p className="mt-2 text-body text-neutral-600">Create a service order. It's saved to this browser only.</p>

      <div className="mt-8">
        <ProNav />
      </div>

      <Card as="form" onSubmit={handleSubmit} className="mt-8 max-w-2xl">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-small font-semibold text-neutral-800">Customer name</span>
            <input
              type="text"
              value={form.customerName}
              onChange={(e) => update("customerName", e.target.value)}
              placeholder="e.g. Jamie Ortiz"
              className="h-tap rounded-full border border-hairline-strong px-3 text-body focus:border-brand-700 focus:outline-none"
            />
            {errors.customerName && <span className="text-small text-danger">{errors.customerName}</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-semibold text-neutral-800">Service</span>
            <select
              value={form.service}
              onChange={(e) => handleServiceChange(e.target.value)}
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
            {errors.date && <span className="text-small text-danger">{errors.date}</span>}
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
            {errors.price && <span className="text-small text-danger">{errors.price}</span>}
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
            <span className="text-small font-semibold text-neutral-800">Notes (optional)</span>
            <textarea
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              rows={3}
              className="rounded-lg border border-hairline-strong px-3 py-2 text-body focus:border-brand-700 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="submit">Create order</Button>
          <Button as={Link} to="/pro/orders" variant="outline">
            Cancel
          </Button>
        </div>
      </Card>
    </Container>
  );
}
