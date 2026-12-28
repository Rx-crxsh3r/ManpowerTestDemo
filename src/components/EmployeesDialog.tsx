import { useMemo, useState } from "react";
import type { Employee } from "../types";
import { plural } from "../utils/format";
import { Dialog } from "./ui/Dialog";
import { StatusLabel } from "./ui/StatusLabel";

const PAGE_SIZE = 50;

interface EmployeesDialogProps {
  title: string;
  employees: Employee[];
  onClose: () => void;
}

export function EmployeesDialog({ title, employees, onClose }: EmployeesDialogProps) {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const matches = useMemo(() => {
    const term = search.trim().toLowerCase();
    return employees
      .filter((e) =>
        [e.employeeName, e.employeeNumber, e.department, e.location].some((v) => v.toLowerCase().includes(term)),
      )
      .sort((a, b) => a.employeeName.localeCompare(b.employeeName));
  }, [employees, search]);

  return (
    <Dialog title={title} description="Matches the filters on the dashboard." width="64rem" onClose={onClose}>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(PAGE_SIZE);
          }}
          aria-label="Search employees"
          placeholder="Search by name, number, department or location"
          className="field sm:max-w-md"
        />
        <p aria-live="polite" className="text-muted">
          {plural(matches.length, "employee")}
        </p>
      </div>

      {matches.length === 0 ? (
        <p className="py-10 text-center text-muted">No employees found.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Department</th>
                <th scope="col">Location</th>
                <th scope="col">Phase</th>
                <th scope="col">Grade</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {matches.slice(0, limit).map((e, i) => (
                <tr key={`${e.employeeNumber}-${i}`}>
                  <td>
                    <span className="block font-semibold">{e.employeeName}</span>
                    <span className="text-[0.9375rem] text-muted">No. {e.employeeNumber}</span>
                  </td>
                  <td data-label="Department">{e.department}</td>
                  <td data-label="Location">{e.location}</td>
                  <td data-label="Phase">{e.projectPhase}</td>
                  <td data-label="Grade">{e.grade}</td>
                  <td data-label="Status">
                    <StatusLabel ok={e.projectStatus === "Active"}>{e.projectStatus}</StatusLabel>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {matches.length > limit ? (
        <button
          type="button"
          onClick={() => setLimit((n) => n + PAGE_SIZE)}
          className="btn btn-secondary mx-auto mt-4 flex"
        >
          Show more
        </button>
      ) : null}
    </Dialog>
  );
}
