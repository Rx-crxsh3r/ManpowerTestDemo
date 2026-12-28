import { useState } from "react";
import { isFaded, totalOf } from "../../utils/chart";
import { formatNumber, formatShare, plural } from "../../utils/format";
import type { ChartProps } from "./ChartCard";

const ROWS_SHOWN = 7;

export function BarChart({ data, selected, onSelect }: ChartProps) {
  const [expanded, setExpanded] = useState(false);
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = totalOf(data);
  const collapsible = data.length > ROWS_SHOWN + 1;
  const rows = collapsible && !expanded ? data.slice(0, ROWS_SHOWN) : data;

  return (
    <>
      <ul className="-mx-2 my-auto space-y-0.5">
        {rows.map((d, i) => (
          <li key={d.name}>
            <button
              type="button"
              onClick={() => onSelect(d.name)}
              aria-pressed={selected === d.name}
              aria-label={`${d.name}: ${plural(d.value, "employee")}, ${formatShare(d.value, total)}`}
              className="block min-h-11 w-full rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-brand-soft"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className={selected === d.name ? "font-semibold" : ""}>{d.name}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-semibold">{formatNumber(d.value)}</span>
                  <span className="ml-2 inline-block w-10 text-right text-sm text-muted">
                    {formatShare(d.value, total)}
                  </span>
                </span>
              </span>
              <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-[#edf3f7]">
                <span
                  className={`block h-full origin-left animate-grow-x rounded-full transition-[width,background-color] duration-500 ease-soft ${
                    isFaded(d.name, selected) ? "bg-brand-pale" : "bg-brand"
                  }`}
                  style={{ width: `${(d.value / max) * 100}%`, animationDelay: `${250 + i * 50}ms` }}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {collapsible ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 min-h-11 self-start font-semibold text-brand-dark underline-offset-4 hover:underline"
        >
          {expanded ? "Show fewer" : `Show all ${data.length}`}
        </button>
      ) : null}
    </>
  );
}
