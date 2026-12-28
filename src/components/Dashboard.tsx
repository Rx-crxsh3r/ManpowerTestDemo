import { useMemo, useState } from "react";
import { DEFAULT_FILTERS, type Employee, type FilterKey, type FilterState } from "../types";
import { plural } from "../utils/format";
import { applyFilters, chartData, countBy, FILTER_FIELDS } from "../utils/workforce";
import { BarChart } from "./charts/BarChart";
import { ChartCard } from "./charts/ChartCard";
import { ColumnChart } from "./charts/ColumnChart";
import { DonutChart } from "./charts/DonutChart";
import { FilterFields } from "./FilterFields";
import { FilterSummary } from "./FilterSummary";
import { KpiCards, type KpiId } from "./KpiCards";
import { KpiDialog } from "./KpiDialog";
import { Dialog } from "./ui/Dialog";
import { UploadIcon } from "./ui/Icons";
import { Spinner } from "./ui/Spinner";

const STATUS_COLORS = ["#1972a5", "#c9791a"];
// Checked for colour-blind separation in this order.
const NATIONALITY_COLORS = ["#0f5c9c", "#46a6dc", "#0a8567", "#7a6fc4", "#c9791a", "#8fa3b0"];

interface DashboardProps {
  employees: Employee[];
  loading: boolean;
  loadError: string;
  /** Omitted for users who cannot upload. */
  onUpload?: () => void;
  onRetry: () => void;
}

export function Dashboard({ employees, loading, loadError, onUpload, onRetry }: DashboardProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [openKpi, setOpenKpi] = useState<KpiId | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const options = useMemo(
    () =>
      Object.fromEntries(
        FILTER_FIELDS.map(({ key }) => [key, countBy(employees, key).map((d) => d.name)]),
      ) as Record<FilterKey, string[]>,
    [employees],
  );
  const filtered = useMemo(() => applyFilters(employees, filters), [employees, filters]);

  const setFilter = (key: FilterKey, value: string) => setFilters((prev) => ({ ...prev, [key]: value }));
  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  if (employees.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-4 py-12">
        <div className="card animate-rise px-6 py-10 text-center">
          {loading ? (
            <Spinner label="Loading employee data…" />
          ) : loadError ? (
            <>
              <h1 className="text-xl font-semibold text-brand-deep">Data did not load</h1>
              <p className="mt-2 text-muted">{loadError}</p>
              <button type="button" onClick={onRetry} className="btn btn-primary mt-6">
                Try again
              </button>
            </>
          ) : (
            <>
              <h1 className="text-xl font-semibold text-brand-deep">No employee data yet</h1>
              <p className="mt-2 text-muted">
                {onUpload
                  ? "Upload your completed template to see the dashboard."
                  : "Your department's data will appear here once it has been uploaded."}
              </p>
              {onUpload ? (
                <button type="button" onClick={onUpload} className="btn btn-primary mt-6">
                  <UploadIcon />
                  Upload data
                </button>
              ) : null}
            </>
          )}
        </div>
      </main>
    );
  }

  const chart = (key: FilterKey) => ({
    data: chartData(employees, filters, key),
    selected: filters[key],
    onSelect: (name: string) => setFilter(key, filters[key] === name ? "All" : name),
  });

  return (
    <main className="mx-auto max-w-[1400px] px-4 pt-5 pb-10 sm:px-6">
      <h1 className="sr-only">Manpower dashboard</h1>

      <section aria-label="Filters" className="card mb-2 hidden grid-cols-3 gap-4 p-5 md:grid xl:grid-cols-6">
        <FilterFields filters={filters} options={options} onChange={setFilter} />
      </section>

      <FilterSummary
        filters={filters}
        shown={filtered.length}
        total={employees.length}
        onRemove={(key) => setFilter(key, "All")}
        onClear={clearFilters}
        onOpenFilters={() => setFiltersOpen(true)}
      />

      <section aria-label="Key figures" className="mt-2">
        <KpiCards employees={filtered} onOpen={setOpenKpi} />
      </section>

      <section aria-labelledby="charts-title" className="mt-8">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-4">
          <h2 id="charts-title" className="text-2xl font-semibold text-brand-deep">
            Headcount
          </h2>
          <p className="text-muted">Select any item to filter the page. Select it again to undo.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ChartCard title="By location" index={0}>
            <BarChart {...chart("location")} />
          </ChartCard>
          <ChartCard title="By project status" index={1}>
            <DonutChart {...chart("projectStatus")} colors={STATUS_COLORS} />
          </ChartCard>
          <ChartCard title="By project phase" index={2}>
            <BarChart {...chart("projectPhase")} />
          </ChartCard>
          <ChartCard title="By department" index={3}>
            <BarChart {...chart("department")} />
          </ChartCard>
          <ChartCard title="By nationality" index={4}>
            <DonutChart {...chart("nationality")} colors={NATIONALITY_COLORS} />
          </ChartCard>
          <ChartCard title="By grade" index={5}>
            <ColumnChart {...chart("grade")} />
          </ChartCard>
        </div>
      </section>

      {openKpi ? (
        <KpiDialog id={openKpi} employees={filtered} onFilter={setFilter} onClose={() => setOpenKpi(null)} />
      ) : null}

      {filtersOpen ? (
        <Dialog
          title="Filters"
          onClose={() => setFiltersOpen(false)}
          footer={
            <>
              <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                Clear all
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setFiltersOpen(false)}>
                Show {plural(filtered.length, "employee")}
              </button>
            </>
          }
        >
          <div className="space-y-4">
            <FilterFields filters={filters} options={options} onChange={setFilter} />
          </div>
        </Dialog>
      ) : null}
    </main>
  );
}
