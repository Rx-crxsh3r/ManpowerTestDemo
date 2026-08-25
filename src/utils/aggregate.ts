import type { Employee } from "../types";

export interface CountDatum {
  name: string;
  value: number;
}

function countBy(employees: Employee[], key: (e: Employee) => string): CountDatum[] {
  const counts = new Map<string, number>();
  for (const e of employees) {
    const k = key(e);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function byLocation(employees: Employee[]): CountDatum[] {
  return countBy(employees, (e) => e.location);
}

export function byProjectStatus(employees: Employee[]): CountDatum[] {
  return countBy(employees, (e) => e.projectStatus);
}

export function byProjectPhase(employees: Employee[]): CountDatum[] {
  const order = ["Design", "Construction", "Testing and Commissioning", "Closure"];
  const data = countBy(employees, (e) => e.projectPhase);
  return data.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
}

export function byDepartment(employees: Employee[]): CountDatum[] {
  return countBy(employees, (e) => e.department);
}

export function byNationality(employees: Employee[]): CountDatum[] {
  return countBy(employees, (e) => e.nationality);
}

export function byGrade(employees: Employee[]): CountDatum[] {
  const data = countBy(employees, (e) => `Grade ${e.grade}`);
  return data.sort((a, b) => a.name.localeCompare(b.name));
}
