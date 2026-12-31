import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import { CategoriesMenu, ProsMenu } from "./NavMenus";
import { mainLinks } from "../../data/navMenu";

const MENUS = [
  { id: "categories", label: "Categories", Panel: CategoriesMenu, width: "md:w-[min(1120px,calc(100%-48px))]" },
  { id: "pros", label: "For pros", Panel: ProsMenu, width: "md:w-[655px]" },
];

const LINK = "flex min-h-[44px] items-center gap-2 rounded-[11px] px-3 text-[15px] font-bold tracking-[-0.012em] transition-colors duration-fast";

// One menu at a time, opened by click or keyboard, never by hover: it covers the
// page, so opening it by accident would hide what the visitor was reading.
// "root" is the phone list; its two groups open the same panels as on desktop.
export default function Navbar() {
  const [menu, setMenu] = useState(null);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const active = MENUS.find((m) => m.id === menu);
  const close = () => setMenu(null);

  useEffect(() => {
    if (!menu) return undefined;
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      setMenu(null);
      // The phone and desktop triggers both exist; focus the one on screen.
      const triggers = headerRef.current.querySelectorAll(`[data-menu="${menu}"], [data-menu="root"]`);
      [...triggers].find((el) => el.offsetParent)?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menu]);

  // On phones the panel replaces the list that had focus.
  useEffect(() => {
    if (active && !panelRef.current.contains(document.activeElement) && document.activeElement === document.body) {
      panelRef.current.querySelector("button, a")?.focus();
    }
  }, [active]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-sticky"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {menu && (
        <div className="fixed inset-0 bg-[#0b211f]/45 backdrop-blur-[5px]" onClick={close} aria-hidden="true" />
      )}

      <div className="relative bg-neutral-0">
        <Container className="flex h-navbar-mobile items-center justify-between gap-5 md:h-navbar">
          <Link to="/" aria-label="Neatlyfy home" onClick={close} className="flex min-h-[44px] shrink-0 items-center">
            <img src="/brand/neatlyfy-logo.svg" alt="" width="129" height="32" className="h-7 w-auto md:h-8" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex lg:gap-3.5">
            {MENUS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                data-menu={id}
                aria-expanded={menu === id}
                aria-controls="nav-panel"
                onClick={() => setMenu(menu === id ? null : id)}
                className={`${LINK} ${menu === id ? "bg-[#e4faf1] text-[#006040]" : "hover:bg-[#e4faf1] hover:text-[#006040]"}`}
              >
                {label}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-fast ${menu === id ? "rotate-180" : ""}`}
                />
              </button>
            ))}
            {mainLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={close}
                className={({ isActive }) =>
                  `${LINK} hover:bg-[#e4faf1] hover:text-[#006040] ${isActive ? "text-brand-700" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-4">
            <Link to="/login" onClick={close} className={`${LINK} hidden hover:text-brand-700 md:flex`}>
              Sign in
            </Link>
            <Button as={Link} to="/request" onClick={close} className="px-3.5 text-[13px] md:px-5 md:text-[15px]">
              Post a job
              <ArrowUpRight size={17} className="hidden md:block" aria-hidden="true" />
            </Button>
            <button
              type="button"
              data-menu="root"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={Boolean(menu)}
              aria-controls="nav-panel"
              onClick={() => setMenu(menu ? null : "root")}
              className="flex h-[44px] w-[44px] items-center justify-center rounded-md md:hidden"
            >
              {menu ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            </button>
          </div>
        </Container>

        <div id="nav-panel">
          {menu === "root" && (
            <nav
              aria-label="Main"
              className="menu-panel-in absolute inset-x-3 top-[calc(100%-4px)] rounded-[18px] border border-hairline bg-neutral-0 p-3 shadow-lg md:hidden"
            >
              {MENUS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMenu(id)}
                  className={`${LINK} min-h-[50px] w-full justify-between hover:bg-neutral-25`}
                >
                  {label}
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              ))}
              {[...mainLinks, { to: "/login", label: "Sign in" }].map(({ to, label }) => (
                <Link key={to} to={to} onClick={close} className={`${LINK} min-h-[50px] hover:bg-neutral-25`}>
                  {label}
                </Link>
              ))}
            </nav>
          )}

          {active && (
            <div
              ref={panelRef}
              className={`menu-panel-in absolute inset-x-3 top-[calc(100%-4px)] mx-auto max-h-[calc(100dvh-82px)] overflow-y-auto rounded-[18px] border border-hairline bg-neutral-0 p-3.5 shadow-lg md:max-h-[calc(100dvh-98px)] md:rounded-[22px] md:p-6 ${active.width}`}
            >
              <button
                type="button"
                onClick={() => setMenu("root")}
                className={`${LINK} mb-1 px-1 text-neutral-600 md:hidden`}
              >
                <ChevronLeft size={17} aria-hidden="true" />
                Menu
              </button>
              <active.Panel onNavigate={close} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
