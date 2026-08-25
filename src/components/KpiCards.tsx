import type { Employee } from "../types";
import { formatNumber, formatSAR } from "../utils/format";

interface KpiCardsProps {
  employees: Employee[];
}

interface Kpi {
  label: string;
  value: string;
  accent: string;
}

export function KpiCards({ employees }: KpiCardsProps) {
  const total = employees.length;
  const active = employees.filter((e) => e.projectStatus === "Active").length;
  const notActive = total - active;
  const nationalities = new Set(employees.map((e) => e.nationality)).size;
  const locations = new Set(employees.map((e) => e.location)).size;
  const holders = employees.filter((e) => e.c1c2c5Holder === "Yes").length;
  const totalSalary = employees.reduce((sum, e) => sum + e.basicSalary, 0);
  const avgSalary = total > 0 ? Math.round(totalSalary / total) : 0;

  const kpis: Kpi[] = [
    { label: "Total Employees", value: formatNumber(total), accent: "#1F4E79" },
    { label: "Active", value: formatNumber(active), accent: "#9BBB59" },
    { label: "Not Active", value: formatNumber(notActive), accent: "#C0504D" },
    { label: "Nationalities Shown", value: formatNumber(nationalities), accent: "#8064A2" },
    { label: "Locations Shown", value: formatNumber(locations), accent: "#4BACC6" },
    { label: "C1/C2/C5 Holders", value: formatNumber(holders), accent: "#F79646" },
    { label: "Total Basic Salary", value: formatSAR(totalSalary), accent: "#1F4E79" },
    { label: "Avg Basic Salary", value: formatSAR(avgSalary), accent: "#4BACC6" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
        >
          <div
            className="mb-2 h-1 w-8 rounded-full"
            style={{ backgroundColor: kpi.accent }}
          />
          <p className="text-[11px] font-medium leading-tight text-slate-500">
            {kpi.label}
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-[#1F2A37] lg:text-xl">
            {kpi.value}
          </p>
        </div>
      ))}
    </div>
  );
}
