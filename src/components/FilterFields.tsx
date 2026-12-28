import type { FilterKey, FilterState } from "../types";
import { FILTER_FIELDS } from "../utils/workforce";

export interface FilterFieldsProps {
  filters: FilterState;
  options: Record<FilterKey, string[]>;
  onChange: (key: FilterKey, value: string) => void;
}

export function FilterFields({ filters, options, onChange }: FilterFieldsProps) {
  return FILTER_FIELDS.map(({ key, label }) => (
    <label key={key} className="block min-w-0">
      <span className="mb-1 block font-medium">{label}</span>
      <select
        value={filters[key]}
        onChange={(e) => onChange(key, e.target.value)}
        className={`field ${filters[key] !== "All" ? "border-brand bg-brand-soft font-semibold" : ""}`}
      >
        <option value="All">All</option>
        {options[key].map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  ));
}
