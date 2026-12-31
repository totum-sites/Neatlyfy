import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowDownUp, ArrowLeft, ArrowRight, Check, CheckCheck, MapPin, RotateCcw, Search, X } from "lucide-react";
import Button from "../components/shared/Button";
import CustomerAvatar from "../components/pro/CustomerAvatar";
import FilterTabs from "../components/pro/FilterTabs";
import ProHeader from "../components/pro/ProHeader";
import StatusBadge from "../components/pro/StatusBadge";
import { market } from "../data/market";
import { serviceName } from "../data/cleaningServices";
import { LEAD_STATUSES, STATUS_LABELS } from "../lib/erpSeed";
import { formatDate, formatShortDate } from "../lib/format";
import { useStoredList } from "../lib/useStored";

function LeadActions({ lead, onStatus }) {
  const { status } = lead;
  if (status === "won") {
    const params = new URLSearchParams({
      customer: lead.customerName,
      service: lead.service,
      city: lead.city,
    });
    return (
      <Button as={Link} to={`/pro/orders/new?${params}`} className="w-full">
        Create order
        <ArrowRight size={17} aria-hidden="true" />
      </Button>
    );
  }
  if (status === "lost") {
    return (
      <Button variant="outline" className="w-full" onClick={() => onStatus("contacted")}>
        <RotateCcw size={16} aria-hidden="true" />
        Reopen lead
      </Button>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-2">
      {status === "new" && (
        <Button className="col-span-2" onClick={() => onStatus("contacted")}>
          <CheckCheck size={17} aria-hidden="true" />
          Mark contacted
        </Button>
      )}
      <Button variant={status === "new" ? "outline" : "primary"} onClick={() => onStatus("won")}>
        <Check size={16} aria-hidden="true" />
        Mark won
      </Button>
      <Button variant="outline" onClick={() => onStatus("lost")}>
        <X size={16} aria-hidden="true" />
        Mark lost
      </Button>
    </div>
  );
}

// /pro/leads. List and detail side by side; on phones, one at a time. The open
// lead is in ?lead=, so the dashboard can link to it and Back returns to the list.
export default function ProInbox() {
  const [leads, saveLeads] = useStoredList("leads");
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [newestFirst, setNewestFirst] = useState(true);
  const detailRef = useRef(null);

  const text = query.trim().toLowerCase();
  const visible = leads
    .filter((l) => filter === "all" || l.status === filter)
    .filter((l) =>
      [l.customerName, serviceName(l.service), l.city, l.message].join(" ").toLowerCase().includes(text)
    )
    .sort((a, b) => (new Date(b.receivedAt) - new Date(a.receivedAt)) * (newestFirst ? 1 : -1));

  const opened = leads.find((l) => l.id === searchParams.get("lead"));
  // Desktop always shows a lead; phones only the one that was opened.
  const current = opened ?? visible[0];
  const newCount = leads.filter((l) => l.status === "new").length;

  const openedId = opened?.id;
  useEffect(() => {
    if (openedId) detailRef.current?.focus({ preventScroll: true });
  }, [openedId]);

  function updateStatus(status) {
    saveLeads(leads.map((l) => (l.id === current.id ? { ...l, status } : l)));
    // Keeps this lead on screen when it leaves the filter that listed it.
    setSearchParams({ lead: current.id }, { replace: true });
    toast.success(`Lead marked as ${STATUS_LABELS[status].toLowerCase()}`);
  }

  return (
    <>
      {/* Phones hide the list and its title while a lead is open. */}
      {opened && <h1 className="sr-only lg:hidden">Lead from {opened.customerName}</h1>}
      <div className={opened ? "hidden lg:block" : ""}>
        <ProHeader title="Leads">
          {newCount > 0
            ? `${newCount} new ${newCount === 1 ? "request" : "requests"} waiting for a reply.`
            : "You're all caught up."}
        </ProHeader>

        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <FilterTabs label="Filter leads" items={leads} statuses={LEAD_STATUSES} value={filter} onChange={setFilter} />
          <label className="flex h-[46px] items-center gap-3 rounded-[10px] border border-hairline bg-neutral-0 px-4 focus-within:ring-2 focus-within:ring-brand-700 lg:w-[240px]">
            <Search size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <span className="sr-only">Search leads</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search leads"
              className="w-full min-w-0 bg-transparent text-body placeholder:text-neutral-500 focus:outline-none lg:text-[15px]"
            />
          </label>
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.16fr_1fr]">
        <section className={`overflow-hidden rounded-lg border border-hairline bg-neutral-0 ${opened ? "hidden lg:block" : ""}`}>
          <div className="flex min-h-[68px] items-center justify-between gap-3 border-b border-hairline px-4 sm:px-6">
            <h2 className="text-[20px] font-bold tracking-[-0.032em]" aria-live="polite">
              Requests <span className="ml-1 text-body font-normal tracking-normal">{visible.length}</span>
            </h2>
            <button
              type="button"
              onClick={() => setNewestFirst(!newestFirst)}
              className="flex min-h-[44px] items-center gap-2 text-small text-neutral-500 hover:text-neutral-900"
            >
              <ArrowDownUp size={16} aria-hidden="true" />
              {newestFirst ? "Newest first" : "Oldest first"}
            </button>
          </div>

          {visible.length === 0 && <p className="p-8 text-center text-neutral-600">No leads match. Try another filter.</p>}

          <ul className="divide-y divide-hairline">
            {visible.map((lead) => {
              const on = lead.id === current?.id;
              return (
                <li key={lead.id}>
                  <Link
                    to={`?lead=${lead.id}`}
                    replace={Boolean(opened)}
                    aria-current={on && opened ? "true" : undefined}
                    className={`flex items-start gap-3.5 px-4 py-4 transition-colors duration-fast sm:px-6 sm:py-[22px] ${
                      on ? "lg:bg-[#eefbf5] lg:shadow-[inset_4px_0_#049e73]" : "hover:bg-neutral-25"
                    }`}
                  >
                    <CustomerAvatar name={lead.customerName} />
                    <span className="min-w-0 flex-1">
                      <span className="flex justify-between gap-3">
                        <span className="font-bold tracking-[-0.012em]">{lead.customerName}</span>
                        <span className="shrink-0 text-caption font-normal text-neutral-500">
                          {formatShortDate(lead.receivedAt)}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-small text-neutral-500">
                        {serviceName(lead.service)} · {lead.city}
                      </span>
                      <span className="mt-2 block sm:hidden">
                        <StatusBadge status={lead.status} />
                      </span>
                    </span>
                    <span className="hidden w-[104px] shrink-0 self-center text-right sm:block">
                      <StatusBadge status={lead.status} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {current && (
          <section
            ref={detailRef}
            tabIndex={-1}
            aria-label={`Lead details: ${current.customerName}`}
            className={`focus:outline-none lg:sticky lg:top-6 ${opened ? "-mt-5 lg:mt-0" : "hidden lg:block"}`}
          >
            <Link
              to="/pro/leads"
              className="mb-2 inline-flex min-h-[44px] items-center gap-2 text-small font-bold text-brand-700 lg:hidden"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All leads
            </Link>
            <div className="rounded-lg border border-hairline bg-neutral-0">
              <div className="flex min-h-[68px] items-center justify-between gap-3 border-b border-hairline px-4 sm:px-6">
                <h2 className="text-[20px] font-bold tracking-[-0.032em]">Lead details</h2>
                <StatusBadge status={current.status} />
              </div>
              <div className="px-4 pb-6 pt-6 sm:px-6">
                <div className="flex items-center gap-4">
                  <CustomerAvatar name={current.customerName} className="h-[62px] w-[62px] text-[19px]" />
                  <div>
                    <h3 className="text-[24px] font-bold leading-tight tracking-[-0.045em]">{current.customerName}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-small text-neutral-500">
                      <MapPin size={16} aria-hidden="true" />
                      {current.city}, {market.state}
                    </p>
                  </div>
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-4 text-[15px]">
                  <div>
                    <dt className="text-small text-neutral-500">Service</dt>
                    <dd className="mt-1 font-bold">{serviceName(current.service)}</dd>
                  </div>
                  <div>
                    <dt className="text-small text-neutral-500">Received</dt>
                    <dd className="mt-1 font-bold">{formatDate(current.receivedAt)}</dd>
                  </div>
                </dl>
                <h4 className="mt-8 text-[15px] font-bold">Customer request</h4>
                <p className="mb-6 mt-3 rounded-md bg-neutral-50 p-5 text-neutral-700">{current.message}</p>
                <LeadActions lead={current} onStatus={updateStatus} />
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
