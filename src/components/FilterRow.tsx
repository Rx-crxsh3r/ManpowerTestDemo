import type { FilterState } from "../types";

interface FilterRowProps {
  filters: FilterState;
  options: {
    location: string[];
    nationality: string[];
    projectStatus: string[];
    projectPhase: string[];
    department: string[];
  };
  onChange: (key: keyof FilterState, value: string) => void;
  onReset: () => void;
}

const FIELDS: { key: keyof FilterState; label: string }[] = [
  { key: "location", label: "Location" },
  { key: "nationality", label: "Nationality" },
  { key: "projectStatus", label: "Project Status" },
  { key: "projectPhase", label: "Project Phase" },
  { key: "department", label: "Department" },
];

export function FilterRow({ filters, options, onChange, onReset }: FilterRowProps) {
  const isFiltered = Object.values(filters).some((v) => v !== "All");

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">
        {FIELDS.map((field) => (
          <div key={field.key} className="min-w-[150px] flex-1">
            <label className="mb-1 block text-xs font-medium text-slate-500">
              {field.label}
            </label>
            <select
              value={filters[field.key]}
              onChange={(e) => onChange(field.key, e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#1F2A37] outline-none transition focus:border-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]/20"
            >
              <option value="All">All</option>
              {options[field.key].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}

        <button
          type="button"
          onClick={onReset}
          disabled={!isFiltered}
          className="mb-[1px] rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
