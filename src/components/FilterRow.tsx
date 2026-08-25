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
  const activeCount = Object.values(filters).filter((v) => v !== "All").length;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Filters
          </h2>
          {activeCount > 0 ? (
            <span className="rounded-full bg-[#1F4E79]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1F4E79]">
              {activeCount} active
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={activeCount === 0}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset filters
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {FIELDS.map((field) => (
          <div key={field.key}>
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
      </div>
    </div>
  );
}
