import type { ReactNode } from "react";
import { Notice } from "../ui/Notice";
import { Spinner } from "../ui/Spinner";

interface DataTableProps {
  headers: string[];
  loading: boolean;
  error: string;
  /** Shown instead of the table when there are no rows. */
  empty: string | null;
  children: ReactNode;
}

export function DataTable({ headers, loading, error, empty, children }: DataTableProps) {
  if (error) return <Notice kind="error">{error}</Notice>;
  return (
    <div className="card animate-rise overflow-hidden">
      {loading ? (
        <Spinner label="Loading…" />
      ) : empty ? (
        <p className="px-4 py-12 text-center text-muted">{empty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{children}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
