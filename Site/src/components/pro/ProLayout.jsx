import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  Briefcase,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Crown,
  Inbox,
  LayoutDashboard,
} from "lucide-react";
import Avatar from "../shared/Avatar";
import ErrorBoundary from "../shared/ErrorBoundary";
import { currentPro } from "../../data/currentPro";
import { useStoredList } from "../../lib/useStored";

const PAGES = [
  { to: "/pro", label: "Dashboard", Icon: LayoutDashboard, end: true },
  { to: "/pro/leads", label: "Leads", Icon: Inbox },
  { to: "/pro/orders", label: "Orders", Icon: ClipboardList },
  { to: "/pro/premium", label: "Premium", Icon: Crown },
];

const FOOT_LINK =
  "flex min-h-[46px] items-center gap-3 rounded-[10px] px-3.5 text-small font-bold text-neutral-600 hover:bg-neutral-25 hover:text-neutral-900";

function Count({ value, className }) {
  if (!value) return null;
  return (
    <span className={`rounded-sm bg-brand-700 text-center text-[11px] font-bold leading-5 text-neutral-0 ${className}`}>
      {value}
      <span className="sr-only"> new</span>
    </span>
  );
}

// Shell of every /pro screen: sidebar and top bar on desktop, top bar and four
// tabs on phones.
export default function ProLayout() {
  const { pathname } = useLocation();
  const [leads] = useStoredList("leads");
  const newLeads = leads.filter((lead) => lead.status === "new").length;
  const page = PAGES.findLast(({ to }) => pathname.startsWith(to));

  return (
    <div className="flex min-h-[calc(100dvh-37px)] flex-col bg-neutral-25 md:flex-row">
      <aside className="hidden shrink-0 border-r border-hairline bg-neutral-0 md:block md:w-[210px] lg:w-[238px]">
        <div className="sticky top-0 flex h-[calc(100dvh-37px)] flex-col overflow-y-auto px-[18px] pb-5 pt-5">
          <Link to="/" aria-label="Neatlyfy home" className="flex min-h-[44px] items-center px-3">
            <img src="/brand/neatlyfy-logo.svg" alt="" width="129" height="32" className="h-8 w-auto" />
          </Link>
          <div className="mt-5 flex items-center gap-3 px-1.5">
            <Avatar pro={currentPro} decorative className="h-10 w-10" />
            <div className="min-w-0">
              <p className="truncate text-small font-bold">{currentPro.name}</p>
              <p className="truncate text-caption font-normal text-neutral-500">{currentPro.business}</p>
            </div>
          </div>
          <p className="mb-3 mt-9 px-3.5 text-[11px] font-bold uppercase tracking-[0.115em] text-neutral-500">Workspace</p>
          <nav aria-label="Workspace" className="space-y-1">
            {PAGES.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center gap-3 rounded-[10px] px-3.5 text-[15px] font-bold tracking-[-0.012em] transition-colors duration-fast ${
                    isActive ? "bg-brand-50 text-brand-700" : "text-neutral-600 hover:bg-neutral-25 hover:text-neutral-900"
                  }`
                }
              >
                <Icon size={19} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                {to === "/pro/leads" && <Count value={newLeads} className="min-w-[23px] px-1" />}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto border-t border-hairline pt-4">
            <Link to="/contact" className={FOOT_LINK}>
              <CircleHelp size={18} aria-hidden="true" />
              Get help
            </Link>
            <Link to="/" className={FOOT_LINK}>
              <ArrowLeft size={18} aria-hidden="true" />
              Back to marketplace
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-hairline bg-neutral-0">
          <div className="flex h-16 items-center justify-between gap-3 px-5 md:h-[76px] md:px-[3.6%]">
            <Link to="/" aria-label="Neatlyfy home" className="flex min-h-[44px] items-center md:hidden">
              <img src="/brand/neatlyfy-logo.svg" alt="" width="129" height="32" className="h-7 w-auto" />
            </Link>
            <p className="hidden items-center gap-2 text-small text-neutral-500 md:flex">
              <Briefcase size={16} aria-hidden="true" />
              Pro workspace
              <ChevronRight size={15} aria-hidden="true" />
              <b className="text-neutral-900">{page.label}</b>
            </p>
            <div className="flex items-center gap-2 md:gap-3">
              <span className="rounded-sm bg-neutral-50 px-2.5 py-1 text-[11px] font-bold text-neutral-600 md:text-[12px]">
                Sample data
              </span>
              <Link
                to="/pro/leads"
                aria-label={newLeads ? `${newLeads} new leads` : "No new leads"}
                className="relative flex h-[44px] w-[44px] items-center justify-center rounded-md hover:bg-neutral-25"
              >
                <Bell size={20} aria-hidden="true" />
                {newLeads > 0 && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
                )}
              </Link>
              <Link to={`/pros/${currentPro.slug}`} aria-label="Your public profile" className="flex h-[44px] w-[44px] items-center justify-center rounded-full">
                <Avatar pro={currentPro} decorative className="h-10 w-10" />
              </Link>
            </div>
          </div>
          <nav aria-label="Workspace" className="grid grid-cols-4 gap-1 px-2.5 pb-2.5 md:hidden">
            {PAGES.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-[10px] text-[12px] font-bold ${
                    isActive ? "bg-brand-50 text-brand-700" : "text-neutral-600"
                  }`
                }
              >
                <Icon size={20} aria-hidden="true" />
                {label}
                {to === "/pro/leads" && <Count value={newLeads} className="absolute right-1.5 top-1 min-w-[18px] px-1 !leading-[17px]" />}
              </NavLink>
            ))}
          </nav>
        </header>

        <main id="main" tabIndex={-1} className="focus:outline-none mx-auto w-full max-w-[1450px] flex-1 px-4 pb-24 pt-6 md:px-[3.6%] md:pb-12 md:pt-9">
          <ErrorBoundary resetKey={pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
