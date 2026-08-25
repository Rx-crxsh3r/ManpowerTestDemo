import { BarPanel } from "./charts/BarPanel";
import { DonutPanel } from "./charts/DonutPanel";
import type { Employee } from "../types";
import {
  byDepartment,
  byGrade,
  byLocation,
  byNationality,
  byProjectPhase,
  byProjectStatus,
} from "../utils/aggregate";

interface ChartsGridProps {
  employees: Employee[];
}

export function ChartsGrid({ employees }: ChartsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
      <BarPanel title="Headcount by Location" data={byLocation(employees)} color="#1F4E79" />
      <BarPanel
        title="Headcount by Project Status"
        data={byProjectStatus(employees)}
        color="#1F4E79"
      />
      <BarPanel
        title="Headcount by Project Phase"
        data={byProjectPhase(employees)}
        color="#1F4E79"
      />
      <BarPanel title="Headcount by Department" data={byDepartment(employees)} color="#1F4E79" />
      <DonutPanel title="Headcount by Nationality" data={byNationality(employees)} />
      <BarPanel title="Headcount by Grade" data={byGrade(employees)} color="#1F4E79" />
    </div>
  );
}
