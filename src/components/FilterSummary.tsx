import type { FilterKey, FilterState } from "../types";
import { formatNumber } from "../utils/format";
import { FILTER_FIELDS } from "../utils/workforce";
import { CloseIcon, FilterIcon } from "./ui/Icons";

interface FilterSummaryProps {
  filters: FilterState;
  shown: number;
  total: number;
  onRemove: (key: FilterKey) => void;
  onClear: () => void;
  onOpenFilters: () => void;
}

/** Stays in view while scrolling, so it is always clear what the numbers cover. */
export function FilterSummary({ filters, shown, total, onRemove, onClear, onOpenFilters }: FilterSummaryProps) {
  const active = FILTER_FIELDS.filter(({ key }) => filters[key] !== "All");

  return (
    <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-2 bg-page/95 px-4 py-2 backdrop-blur-sm sm:top-[4.75rem] sm:-mx-6 sm:px-6">
      <p className="mr-auto" aria-live="polite">
        Showing <strong className="font-semibold">{formatNumber(shown)}</strong> of {formatNumber(total)} employees
      </p>
      <button type="button" onClick={onOpenFilters} className="btn btn-secondary md:hidden">
        <FilterIcon />
        Filters{active.length > 0 ? ` (${active.length})` : ""}
      </button>
      {active.length > 0 ? (
        <div className="flex w-full flex-wrap gap-2 md:w-auto">
          {active.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => onRemove(key)}
              aria-label={`Remove filter ${label}: ${filters[key]}`}
              className="flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-white transition-colors hover:bg-brand-dark"
            >
              {filters[key]}
              <CloseIcon size={16} />
            </button>
          ))}
          <button
            type="button"
            onClick={onClear}
            className="min-h-11 px-2 font-semibold text-brand-dark underline-offset-4 hover:underline"
          >
            Clear all
          </button>
        </div>
      ) : null}
    </div>
  );
}
