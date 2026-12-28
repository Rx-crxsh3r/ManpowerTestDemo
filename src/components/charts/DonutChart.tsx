import { useEffect, useState } from "react";
import { isFaded, totalOf } from "../../utils/chart";
import { formatNumber, formatShare, plural } from "../../utils/format";
import type { ChartProps } from "./ChartCard";

const RADIUS = 42;
const GAP = 1.2;

interface DonutChartProps extends ChartProps {
  /** Assigned by position in `data`; categories past the end share the last one. */
  colors: string[];
}

export function DonutChart({ data, colors, selected, onSelect }: DonutChartProps) {
  const [drawn, setDrawn] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const total = totalOf(data);
  const focus = data.find((d) => d.name === (hovered ?? selected));

  useEffect(() => {
    const timer = window.setTimeout(() => setDrawn(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const colorOf = (index: number) => colors[Math.min(index, colors.length - 1)];
  const arcs = data.map((d, i) => {
    const before = data.slice(0, i).reduce((sum, x) => sum + x.value, 0);
    return {
      ...d,
      color: colorOf(i),
      start: total ? (before / total) * 100 : 0,
      length: total ? (d.value / total) * 100 : 0,
    };
  });
  const gap = arcs.filter((a) => a.value > 0).length > 1 ? GAP : 0;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative size-44">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#edf3f7" strokeWidth="12" />
          {arcs.map((a) => (
            <circle
              key={a.name}
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke={a.color}
              strokeWidth={hovered === a.name ? 15 : 12}
              pathLength={100}
              strokeDasharray={`${drawn ? Math.max(0, a.length - gap) : 0} 100`}
              strokeDashoffset={drawn ? -a.start : 0}
              opacity={a.value === 0 ? 0 : isFaded(a.name, selected) ? 0.3 : 1}
              className="cursor-pointer transition-all duration-700 ease-soft"
              onClick={() => onSelect(a.name)}
              onMouseEnter={() => setHovered(a.name)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center">
          <span className="text-3xl font-semibold text-brand-deep tabular-nums">
            {formatNumber(focus ? focus.value : total)}
          </span>
          <span className="max-w-full truncate text-sm text-muted">{focus ? focus.name : "employees"}</span>
        </div>
      </div>

      <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,11.5rem),1fr))] gap-x-3">
        {arcs.map((a) => (
          <li key={a.name} className="min-w-0">
            <button
              type="button"
              onClick={() => onSelect(a.name)}
              onMouseEnter={() => setHovered(a.name)}
              onMouseLeave={() => setHovered(null)}
              aria-pressed={selected === a.name}
              aria-label={`${a.name}: ${plural(a.value, "employee")}, ${formatShare(a.value, total)}`}
              className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left transition-colors hover:bg-brand-soft ${
                selected === a.name ? "font-semibold" : ""
              }`}
            >
              <span className="size-3 shrink-0 rounded-sm" style={{ backgroundColor: a.color }} />
              <span className="min-w-0 flex-1 leading-tight">{a.name}</span>
              <span className="font-semibold tabular-nums">{formatNumber(a.value)}</span>
              <span className="w-9 text-right text-sm font-normal text-muted tabular-nums">
                {formatShare(a.value, total)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
