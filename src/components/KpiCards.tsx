import type { ReactNode } from "react";
import { useCountUp } from "../hooks/useCountUp";
import type { Employee } from "../types";
import { formatNumber, formatSAR, formatShare } from "../utils/format";
import { countBy, sumSalary } from "../utils/workforce";
import { ChevronIcon } from "./ui/Icons";

export type KpiId =
  | "total"
  | "active"
  | "notActive"
  | "nationalities"
  | "locations"
  | "holders"
  | "totalSalary"
  | "averageSalary";

interface KpiCardsProps {
  employees: Employee[];
  onOpen: (id: KpiId) => void;
}

function mostCommon(employees: Employee[], key: "nationality" | "location"): string {
  const [first, second] = countBy(employees, key);
  return first && first.value !== second?.value ? `Most: ${first.name}` : "See breakdown";
}

export function KpiCards({ employees, onOpen }: KpiCardsProps) {
  const total = employees.length;
  const active = employees.filter((e) => e.projectStatus === "Active").length;
  const holders = employees.filter((e) => e.c1c2c5Holder === "Yes").length;
  const salary = sumSalary(employees);
  const share = (n: number) => `${formatShare(n, total)} of total`;

  const kpis: { id: KpiId; label: string; value: number; note: string; money?: boolean; mark?: ReactNode }[] = [
    { id: "total", label: "Total employees", value: total, note: "View the list" },
    { id: "active", label: "Active", value: active, note: share(active), mark: <Dot className="bg-brand" /> },
    {
      id: "notActive",
      label: "Not active",
      value: total - active,
      note: share(total - active),
      mark: <Dot className="bg-amber" />,
    },
    {
      id: "nationalities",
      label: "Nationalities",
      value: countBy(employees, "nationality").length,
      note: mostCommon(employees, "nationality"),
    },
    {
      id: "locations",
      label: "Locations",
      value: countBy(employees, "location").length,
      note: mostCommon(employees, "location"),
    },
    { id: "holders", label: "C1/C2/C5 holders", value: holders, note: share(holders) },
    { id: "totalSalary", label: "Total basic salary", value: salary, note: "Excludes allowances", money: true },
    {
      id: "averageSalary",
      label: "Average basic salary",
      value: total ? Math.round(salary / total) : 0,
      note: "Per employee",
      money: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {kpis.map((kpi, i) => {
        const lead = kpi.id === "total";
        return (
          <button
            key={kpi.id}
            type="button"
            onClick={() => onOpen(kpi.id)}
            style={{ animationDelay: `${i * 40}ms` }}
            className={`group flex animate-rise flex-col rounded-[0.875rem] border p-4 text-left shadow-card transition-[box-shadow,border-color,background-color] duration-200 hover:shadow-lift sm:p-5 ${
              lead
                ? "border-brand-deep bg-brand-deep text-white hover:bg-brand-dark"
                : "border-line bg-white hover:border-brand"
            }`}
          >
            <span className="flex items-start gap-2 leading-tight font-medium">
              {kpi.mark}
              {kpi.label}
            </span>
            <span
              className={`pt-2 font-semibold tabular-nums ${lead ? "" : "text-brand-deep"} ${
                kpi.money ? "text-xl min-[400px]:text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
              }`}
            >
              <CountUp value={kpi.value} money={kpi.money} />
            </span>
            <span
              className={`mt-auto flex items-end pt-1 justify-between gap-2 text-[0.9375rem] leading-snug ${
                lead ? "text-white/90" : "text-muted"
              }`}
            >
              {kpi.note}
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                <ChevronIcon size={18} />
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Dot({ className }: { className: string }) {
  return <span className={`mt-1 size-3 shrink-0 rounded-full ${className}`} />;
}

function CountUp({ value, money }: { value: number; money?: boolean }) {
  const shown = useCountUp(value);
  return money ? formatSAR(shown) : formatNumber(shown);
}
