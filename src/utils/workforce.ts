import type { Employee, FilterKey, FilterState } from "../types";

export interface CountDatum {
  name: string;
  value: number;
}

export const FILTER_FIELDS: { key: FilterKey; label: string }[] = [
  { key: "location", label: "Location" },
  { key: "nationality", label: "Nationality" },
  { key: "projectStatus", label: "Project status" },
  { key: "projectPhase", label: "Project phase" },
  { key: "department", label: "Department" },
  { key: "grade", label: "Grade" },
];

const FIXED_ORDER: Partial<Record<FilterKey, string[]>> = {
  projectStatus: ["Active", "Not Active"],
  projectPhase: ["Design", "Construction", "Testing and Commissioning", "Closure"],
  grade: ["Grade 5", "Grade 6", "Grade 7"],
};

/** The value an employee is grouped under. Optional fields can be blank. */
export function groupOf(employee: Employee, key: FilterKey): string {
  if (key === "grade") return `Grade ${employee.grade}`;
  return employee[key] || "Not recorded";
}

/** `except` skips one filter, so a chart can still show its other categories. */
export function applyFilters(employees: Employee[], filters: FilterState, except?: FilterKey): Employee[] {
  const active = FILTER_FIELDS.filter(({ key }) => key !== except && filters[key] !== "All");
  if (active.length === 0) return employees;
  return employees.filter((e) => active.every(({ key }) => groupOf(e, key) === filters[key]));
}

export function countBy(employees: Employee[], key: FilterKey): CountDatum[] {
  const counts = new Map<string, number>();
  for (const e of employees) {
    const name = groupOf(e, key);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const data = Array.from(counts, ([name, value]) => ({ name, value }));
  const order = FIXED_ORDER[key];
  return order
    ? data.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))
    : data.sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
}

/** Counts under the current filters, in an order that never changes as filters do. */
export function chartData(all: Employee[], filters: FilterState, key: FilterKey): CountDatum[] {
  const counts = new Map(countBy(applyFilters(all, filters, key), key).map((d) => [d.name, d.value]));
  return countBy(all, key).map(({ name }) => ({ name, value: counts.get(name) ?? 0 }));
}

export function sumSalary(employees: Employee[]): number {
  return employees.reduce((sum, e) => sum + e.basicSalary, 0);
}
