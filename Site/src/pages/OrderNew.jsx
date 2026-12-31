import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import ProHeader from "../components/pro/ProHeader";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import { get, set } from "../lib/localStorage";
import { todayLocalIso } from "../lib/date";
import { cleaningServices } from "../data/cleaningServices";
import { market } from "../data/market";
import { ORDER_STATUSES, STATUS_LABELS } from "../lib/erpSeed";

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
    date: todayLocalIso(),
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
    <>
      <ProHeader title="New order">Create a service order. It&apos;s saved to this browser only.</ProHeader>

      <Card as="form" onSubmit={handleSubmit} className="mt-7 max-w-3xl">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-small font-bold">Customer name</span>
            <input
              type="text"
              value={form.customerName}
              onChange={(e) => update("customerName", e.target.value)}
              placeholder="e.g. Jamie Ortiz"
              className="h-tap rounded-md border border-hairline-strong px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
            {errors.customerName && <span className="text-small text-danger">{errors.customerName}</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold">Service</span>
            <select
              value={form.service}
              onChange={(e) => handleServiceChange(e.target.value)}
              className="h-tap rounded-md border border-hairline-strong bg-neutral-0 px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              {cleaningServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold">Neighborhood</span>
            <select
              value={form.neighborhood}
              onChange={(e) => update("neighborhood", e.target.value)}
              className="h-tap rounded-md border border-hairline-strong bg-neutral-0 px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              {market.neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold">Date</span>
            <input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className="h-tap rounded-md border border-hairline-strong px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
            {errors.date && <span className="text-small text-danger">{errors.date}</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold">Price (USD)</span>
            <input
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              className="h-tap rounded-md border border-hairline-strong px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            />
            {errors.price && <span className="text-small text-danger">{errors.price}</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold">Status</span>
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value)}
              className="h-tap rounded-md border border-hairline-strong bg-neutral-0 px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-small font-bold">Notes (optional)</span>
            <textarea
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              rows={3}
              className="rounded-md border border-hairline-strong px-3 py-2 text-body focus:outline-none focus:ring-2 focus:ring-brand-700"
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
    </>
  );
}
