import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Hover/focus mega-menu for the desktop navbar.
//
// Adapted from the shared "dropdown-navigation" component. Three things had to
// change beyond styling, because the original is a marketing demo rather than a
// working nav:
//   1. Every submenu entry was a dead `href="#"`. They're real <Link>s now, so
//      the menu actually navigates.
//   2. The `link` prop existed on the item type but was never read, so
//      link-only entries (no submenu) rendered as inert <button>s. A top-level
//      item with a `link` is now a <Link>.
//   3. It opened on hover only — unreachable by keyboard. Focus opens it,
//      Escape closes it, and the trigger carries aria-expanded/aria-haspopup.
//
// Colors map to the Neatlyfy token scale (teal/neutral) instead of the shadcn
// semantic tokens the original used (`bg-background`, `text-muted-foreground`,
// `border-border`, …), none of which exist in this Tailwind config.
export function DropdownNavigation({ navItems, transparent = false }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const closeTimer = useRef(null);

  // A small grace period stops the menu from snapping shut while the pointer
  // crosses the gap between the trigger and the panel below it.
  const open = (label) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };
  const closeNow = () => {
    clearTimeout(closeTimer.current);
    setOpenMenu(null);
  };

  const triggerBase =
    "text-body font-medium py-1.5 px-4 flex cursor-pointer group transition-colors duration-fast items-center justify-center gap-1 relative rounded-full";
  const triggerTone = transparent
    ? "text-neutral-0/85 hover:text-neutral-0"
    : "text-neutral-700 hover:text-neutral-900";

  return (
    <nav
      aria-label="Main"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeNow();
      }}
    >
      <ul className="flex items-center">
        {navItems.map((navItem) => {
          const hasMenu = Boolean(navItem.subMenus?.length);
          const isOpen = openMenu === navItem.label;
          const showPill = hoveredId === navItem.id || isOpen;

          const triggerContent = (
            <>
              <span>{navItem.label}</span>
              {navItem.badge && (
                <span className="ml-1 rounded-full bg-teal-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-900">
                  {navItem.badge}
                </span>
              )}
              {hasMenu && (
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`duration-base transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              )}
              {showPill && (
                <motion.span
                  layoutId="nav-hover-pill"
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 rounded-full ${
                    transparent ? "bg-neutral-0/15" : "bg-teal-50"
                  }`}
                />
              )}
            </>
          );

          const triggerProps = {
            className: `${triggerBase} ${triggerTone}`,
            onMouseEnter: () => {
              setHoveredId(navItem.id);
              if (hasMenu) open(navItem.label);
            },
            onMouseLeave: () => setHoveredId(null),
            onFocus: () => {
              setHoveredId(navItem.id);
              if (hasMenu) open(navItem.label);
            },
            ...(hasMenu && { "aria-expanded": isOpen, "aria-haspopup": true }),
          };

          return (
            <li
              key={navItem.label}
              className="relative"
              onMouseLeave={hasMenu ? scheduleClose : undefined}
              onBlur={(event) => {
                // Only close once focus has actually left this item's subtree,
                // otherwise tabbing into the panel would dismiss it.
                if (hasMenu && !event.currentTarget.contains(event.relatedTarget)) closeNow();
              }}
            >
              {navItem.link ? (
                <Link to={navItem.link} {...triggerProps}>
                  {triggerContent}
                </Link>
              ) : (
                <button type="button" onClick={() => (isOpen ? closeNow() : open(navItem.label))} {...triggerProps}>
                  {triggerContent}
                </button>
              )}

              <AnimatePresence>
                {isOpen && hasMenu && (
                  <div
                    className="absolute left-0 top-full z-dropdown pt-3"
                    onMouseEnter={() => open(navItem.label)}
                  >
                    <motion.div
                      layoutId="nav-menu-panel"
                      className="max-w-[min(88vw,920px)] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-0 p-6 shadow-md"
                    >
                      <div className="flex gap-8">
                        {navItem.subMenus.map((sub) => (
                          <motion.div layout key={sub.title} className="min-w-0">
                            <h3 className="mb-4 text-caption uppercase tracking-widest text-neutral-500">
                              {sub.title}
                            </h3>
                            <ul className="space-y-4">
                              {sub.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <li key={item.label}>
                                    <Link
                                      to={item.link}
                                      onClick={closeNow}
                                      className="group flex items-start gap-3"
                                    >
                                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-700 transition-colors duration-fast group-hover:border-teal-400 group-hover:bg-teal-50 group-hover:text-teal-700">
                                        <Icon size={18} aria-hidden="true" />
                                      </span>
                                      <span className="leading-5">
                                        <span className="block whitespace-nowrap text-small font-medium text-neutral-900">
                                          {item.label}
                                        </span>
                                        <span className="block whitespace-nowrap text-caption font-normal text-neutral-500 transition-colors duration-fast group-hover:text-neutral-700">
                                          {item.description}
                                        </span>
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default DropdownNavigation;
