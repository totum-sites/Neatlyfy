import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import Container from "../components/shared/Container";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import ProNav from "../components/pro/ProNav";
import StatusBadge from "../components/pro/StatusBadge";
import { get, set } from "../lib/localStorage";
import { formatDate } from "../lib/format";
import { cleaningServices } from "../data/cleaningServices";
import { LEAD_STATUSES } from "../lib/erpSeed";

const FILTER_LABELS = { all: "All", new: "New", contacted: "Contacted", won: "Won", lost: "Lost" };

function serviceName(slug) {
  return cleaningServices.find((s) => s.slug === slug)?.name || slug;
}

export default function ProInbox() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState(() => get("leads", []));
  const [filter, setFilter] = useState("all");

  const sorted = leads.slice().sort((a, b) => new Date(b.receivedAt) - new Date(a.receivedAt));
  const visible = filter === "all" ? sorted : sorted.filter((l) => l.status === filter);
  const newCount = leads.filter((l) => l.status === "new").length;

  function updateStatus(id, status) {
    const updated = leads.map((l) => (l.id === id ? { ...l, status } : l));
    setLeads(updated);
    set("leads", updated);
    toast.success(`Lead marked as ${FILTER_LABELS[status].toLowerCase()}`);
  }

  function convertToOrder(lead) {
    const params = new URLSearchParams({
      customer: lead.customerName,
      service: lead.service,
      neighborhood: lead.neighborhood,
    });
    navigate(`/pro/orders/new?${params.toString()}`);
  }

  return (
    <Container className="py-section-md">
      <p className="font-mono text-eyebrow uppercase text-neutral-500">Pro workspace</p>
      <h1 className="mt-3 text-h2 text-neutral-900">Leads</h1>
      <p className="mt-2 max-w-prose68 text-body text-neutral-600">
        Requests from customers who want a quote.{" "}
        {newCount > 0 ? `${newCount} new, waiting on a reply.` : "You're all caught up."}
      </p>

      <div className="mt-8">
        <ProNav />
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {["all", ...LEAD_STATUSES].map((f) => (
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
            {FILTER_LABELS[f]}
            {f !== "all" && ` (${leads.filter((l) => l.status === f).length})`}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {visible.length === 0 && <Card className="text-center text-body text-neutral-600">No leads in this filter.</Card>}

        {visible.map((lead) => (
          <Card key={lead.id} className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-h4 text-neutral-900">{lead.customerName}</h3>
                <StatusBadge status={lead.status} />
              </div>
              <p className="mt-1 text-small text-neutral-600">
                {serviceName(lead.service)} · {lead.neighborhood} · {formatDate(lead.receivedAt)}
              </p>
              <p className="mt-3 text-body text-neutral-700">{lead.message}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-stretch">
              {lead.status === "new" && (
                <Button size="sm" variant="outline" onClick={() => updateStatus(lead.id, "contacted")}>
                  Mark contacted
                </Button>
              )}
              {(lead.status === "new" || lead.status === "contacted") && (
                <Button size="sm" variant="ghost" onClick={() => updateStatus(lead.id, "won")}>
                  Mark won
                </Button>
              )}
              {(lead.status === "new" || lead.status === "contacted") && (
                <Button size="sm" variant="ghost" onClick={() => updateStatus(lead.id, "lost")}>
                  Mark lost
                </Button>
              )}
              {lead.status === "won" && (
                <Button size="sm" onClick={() => convertToOrder(lead)}>
                  Create order <ArrowRight size={14} />
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
