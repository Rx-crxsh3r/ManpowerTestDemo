import { useMemo, useState } from "react";
import { FilterRow } from "./FilterRow";
import { KpiCards } from "./KpiCards";
import { ChartsGrid } from "./ChartsGrid";
import type { Employee, FilterState } from "../types";
import { DEFAULT_FILTERS } from "../types";

interface DashboardProps {
  employees: Employee[];
  loading: boolean;
  loadError: string;
  canUpload: boolean;
  onRetry: () => void;
}

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

export function Dashboard({ employees, loading, loadError, canUpload, onRetry }: DashboardProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const options = useMemo(
    () => ({
      location: uniqueSorted(employees.map((e) => e.location)),
      nationality: uniqueSorted(employees.map((e) => e.nationality)),
      projectStatus: uniqueSorted(employees.map((e) => e.projectStatus)),
      projectPhase: uniqueSorted(employees.map((e) => e.projectPhase)),
      department: uniqueSorted(employees.map((e) => e.department)),
    }),
    [employees],
  );

  const filtered = useMemo(() => {
    return employees.filter((e) => {
      if (filters.location !== "All" && e.location !== filters.location) return false;
      if (filters.nationality !== "All" && e.nationality !== filters.nationality) return false;
      if (filters.projectStatus !== "All" && e.projectStatus !== filters.projectStatus) return false;
      if (filters.projectPhase !== "All" && e.projectPhase !== filters.projectPhase) return false;
      if (filters.department !== "All" && e.department !== filters.department) return false;
      return true;
    });
  }, [employees, filters]);

  function handleFilterChange(key: keyof FilterState, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  if (loading || loadError || employees.length === 0) {
    return (
      <main className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm">
          {loading ? (
            <>
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#1F4E79]" />
              <p className="mt-3 text-sm text-slate-500">Loading data&hellip;</p>
            </>
          ) : loadError ? (
            <>
              <p className="text-sm font-medium text-[#C0504D]">{loadError}</p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 rounded-lg bg-[#1F4E79] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5a]"
              >
                Try again
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[#1F2A37]">No data yet</p>
              <p className="mt-1 text-sm text-slate-500">
                {canUpload
                  ? "Use the orange upload button at the top right to add your data."
                  : "Data will appear here once it has been uploaded for your department."}
              </p>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1400px] space-y-4 px-4 py-5 sm:px-6">
      <FilterRow
        filters={filters}
        options={options}
        onChange={handleFilterChange}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      <KpiCards employees={filtered} />

      <ChartsGrid employees={filtered} />

      <p className="pb-2 text-center text-xs text-slate-400">
        Showing {filtered.length} of {employees.length} employees
      </p>
    </main>
  );
}
