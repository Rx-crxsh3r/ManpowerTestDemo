import { isFaded, totalOf } from "../../utils/chart";
import { formatNumber, formatShare, plural } from "../../utils/format";
import type { ChartProps } from "./ChartCard";

export function ColumnChart({ data, selected, onSelect }: ChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = totalOf(data);

  return (
    <ul className="flex h-64 items-stretch justify-around gap-2">
      {data.map((d, i) => (
        <li key={d.name} className="flex-1">
          <button
            type="button"
            onClick={() => onSelect(d.name)}
            aria-pressed={selected === d.name}
            aria-label={`${d.name}: ${plural(d.value, "employee")}, ${formatShare(d.value, total)}`}
            className="flex h-full w-full flex-col items-center rounded-lg px-1 py-2 transition-colors hover:bg-brand-soft"
          >
            <span className="flex w-full flex-1 flex-col items-center justify-end">
              <span className="tabular-nums">
                <span className="text-lg font-semibold">{formatNumber(d.value)}</span>
                <span className="ml-1.5 text-sm text-muted">{formatShare(d.value, total)}</span>
              </span>
              <span
                className={`mt-1 w-full max-w-14 origin-bottom animate-grow-y rounded-t-md transition-[height,background-color] duration-500 ease-soft ${
                  isFaded(d.name, selected) ? "bg-brand-pale" : "bg-brand"
                }`}
                style={{ height: `${(d.value / max) * 82}%`, animationDelay: `${300 + i * 70}ms` }}
              />
            </span>
            <span className="w-full border-t border-[#9db6c5] pt-2">{d.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
