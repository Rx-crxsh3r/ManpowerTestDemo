import type { Employee, FilterKey } from "../types";
import { formatNumber, formatSAR, formatShare, plural } from "../utils/format";
import { countBy, groupOf, sumSalary } from "../utils/workforce";
import { EmployeesDialog } from "./EmployeesDialog";
import type { KpiId } from "./KpiCards";
import { Dialog } from "./ui/Dialog";
import { ChevronIcon } from "./ui/Icons";

interface KpiDialogProps {
  id: KpiId;
  employees: Employee[];
  onFilter: (key: FilterKey, value: string) => void;
  onClose: () => void;
}

export function KpiDialog({ id, employees, onFilter, onClose }: KpiDialogProps) {
  switch (id) {
    case "total":
      return <EmployeesDialog title="Employees" employees={employees} onClose={onClose} />;
    case "active":
      return (
        <EmployeesDialog
          title="Active employees"
          employees={employees.filter((e) => e.projectStatus === "Active")}
          onClose={onClose}
        />
      );
    case "notActive":
      return (
        <EmployeesDialog
          title="Not active employees"
          employees={employees.filter((e) => e.projectStatus === "Not Active")}
          onClose={onClose}
        />
      );
    case "holders":
      return (
        <EmployeesDialog
          title="C1/C2/C5 holders"
          employees={employees.filter((e) => e.c1c2c5Holder === "Yes")}
          onClose={onClose}
        />
      );
    case "nationalities":
      return <GroupsDialog title="Nationalities" groupBy="nationality" {...{ employees, onFilter, onClose }} />;
    case "locations":
      return <GroupsDialog title="Locations" groupBy="location" {...{ employees, onFilter, onClose }} />;
    default:
      return <SalaryDialog employees={employees} onClose={onClose} />;
  }
}

function GroupsDialog({
  title,
  groupBy,
  employees,
  onFilter,
  onClose,
}: Omit<KpiDialogProps, "id"> & { title: string; groupBy: FilterKey }) {
  return (
    <Dialog title={title} description="Choose one to filter the dashboard." onClose={onClose}>
      <ul className="divide-y divide-line">
        {countBy(employees, groupBy).map((d) => (
          <li key={d.name}>
            <button
              type="button"
              onClick={() => {
                onFilter(groupBy, d.name);
                onClose();
              }}
              className="flex min-h-13 w-full items-center gap-3 rounded-lg px-2 text-left transition-colors hover:bg-brand-soft"
            >
              <span className="flex-1 font-medium">{d.name}</span>
              <span className="tabular-nums">{plural(d.value, "employee")}</span>
              <span className="w-11 text-right text-muted tabular-nums">{formatShare(d.value, employees.length)}</span>
              <span className="text-brand">
                <ChevronIcon size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

function SalaryDialog({ employees, onClose }: { employees: Employee[]; onClose: () => void }) {
  const rows = countBy(employees, "grade").map((d) => {
    const total = sumSalary(employees.filter((e) => groupOf(e, "grade") === d.name));
    return { ...d, total, average: total / d.value };
  });
  const total = sumSalary(employees);

  return (
    <Dialog
      title="Basic salary by grade"
      description="Mobile and car allowances are not included."
      width="42rem"
      onClose={onClose}
    >
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Grade</th>
              <th scope="col" className="text-right">Employees</th>
              <th scope="col" className="text-right">Average</th>
              <th scope="col" className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="font-semibold">{r.name}</td>
                <td data-label="Employees" className="tabular-nums md:text-right">{formatNumber(r.value)}</td>
                <td data-label="Average" className="tabular-nums md:text-right">{formatSAR(r.average)}</td>
                <td data-label="Total" className="tabular-nums md:text-right">{formatSAR(r.total)}</td>
              </tr>
            ))}
            <tr className="bg-brand-soft font-semibold">
              <td>All shown</td>
              <td data-label="Employees" className="tabular-nums md:text-right">{formatNumber(employees.length)}</td>
              <td data-label="Average" className="tabular-nums md:text-right">
                {formatSAR(employees.length ? total / employees.length : 0)}
              </td>
              <td data-label="Total" className="tabular-nums md:text-right">{formatSAR(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Dialog>
  );
}
