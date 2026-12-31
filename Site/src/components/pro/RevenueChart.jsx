import { useState } from "react";
import { formatCurrency } from "../../lib/format";

const TICKS = 4;

// Round axis top: the smallest 1, 2, 2.5 or 5 x 10^n step that fits in 4 ticks.
function axisStep(max) {
  const rough = Math.max(max, 1) / TICKS;
  const unit = 10 ** Math.floor(Math.log10(rough));
  return [1, 2, 2.5, 5, 10].find((n) => n * unit >= rough) * unit;
}

// Monthly revenue as bars, with the order count written under each month. The
// two measures don't share an axis on purpose: a second scale would suggest a
// relation that only depends on how it was drawn.
export default function RevenueChart({ months }) {
  const [active, setActive] = useState(null);
  const step = axisStep(Math.max(...months.map((m) => m.revenue)));
  const top = step * TICKS;

  return (
    <figure>
      <div aria-hidden="true" className="flex gap-3 pt-7 text-[12px] text-neutral-500 sm:text-[13px]">
        <div className="relative h-[200px] w-10 shrink-0 md:h-[230px]">
          {Array.from({ length: TICKS + 1 }, (_, i) => (
            <span key={i} className="absolute right-0 translate-y-1/2 leading-none" style={{ bottom: `${(i / TICKS) * 100}%` }}>
              {formatCurrency(i * step)}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-x-0 top-0 h-[200px] md:h-[230px]">
            {Array.from({ length: TICKS + 1 }, (_, i) => (
              <span key={i} className="absolute inset-x-0 border-t border-hairline" style={{ bottom: `${(i / TICKS) * 100}%` }} />
            ))}
          </div>
          <div className="relative flex" onMouseLeave={() => setActive(null)}>
            {months.map(({ label, revenue, orders, live }, i) => (
              <div key={label} className="min-w-0 flex-1 text-center" onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <div className={`relative flex h-[200px] items-end justify-center md:h-[230px] ${active === i ? "bg-neutral-900/[.04]" : ""}`}>
                  <div
                    className={`relative w-[52%] max-w-[46px] rounded-t-[4px] ${live ? "bg-brand-700" : "bg-[#7fe6c0]"}`}
                    style={{ height: `${(revenue / top) * 100}%` }}
                  >
                    {(live || active === i) && (
                      <span className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-sm bg-neutral-0 px-1.5 text-[13px] font-bold text-neutral-900">
                        {formatCurrency(revenue)}
                      </span>
                    )}
                  </div>
                </div>
                <p className={`mt-2.5 ${live ? "font-bold text-neutral-900" : ""}`}>{label}</p>
                <p className="mt-0.5">
                  {orders}
                  <span className="hidden sm:inline"> {orders === 1 ? "order" : "orders"}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-1 text-center sm:hidden">orders per month</p>
        </div>
      </div>
      <table className="sr-only">
        <caption>Revenue and orders by month</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Revenue</th>
            <th scope="col">Orders</th>
          </tr>
        </thead>
        <tbody>
          {months.map(({ label, revenue, orders }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{formatCurrency(revenue)}</td>
              <td>{orders}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-caption font-normal text-neutral-500">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] bg-brand-700" aria-hidden="true" />
          This month, from completed orders
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] bg-[#7fe6c0]" aria-hidden="true" />
          Earlier months are illustrative
        </span>
      </figcaption>
    </figure>
  );
}
