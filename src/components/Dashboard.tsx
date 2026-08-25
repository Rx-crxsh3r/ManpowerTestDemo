import { useMemo, useState } from "react";
import { Header } from "./Header";
import { FilterRow } from "./FilterRow";
import { KpiCards } from "./KpiCards";
import { ChartsGrid } from "./ChartsGrid";
import { AddDataModal } from "./AddDataModal";
import type { Employee, FilterState } from "../types";
import { DEFAULT_FILTERS } from "../types";

interface DashboardProps {
  employees: Employee[];
  onAddRows: (rows: Employee[]) => void;
  onLogout: () => void;
}

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

export function Dashboard({ employees, onAddRows, onLogout }: DashboardProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [modalOpen, setModalOpen] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <Header onAddData={() => setModalOpen(true)} onLogout={onLogout} />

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
          Showing {filtered.length} of {employees.length} employees &middot;
          client-side demo data, not connected to a live HR system
        </p>
      </main>

      {modalOpen ? (
        <AddDataModal onClose={() => setModalOpen(false)} onAccept={onAddRows} />
      ) : null}
    </div>
  );
}
