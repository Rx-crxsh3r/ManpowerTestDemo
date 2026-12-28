import { useState } from "react";
import { api } from "../../api";
import { useLoad } from "../../hooks/useLoad";
import { ACCESS_LABELS, type Access, type ActivityEntry } from "../../types";
import { formatDateTime, plural } from "../../utils/format";
import { DataTable } from "./DataTable";

const loadActivity = () => api.activity().then((r) => r.activity);

const ACTION_LABELS: Record<string, string> = {
  LOGIN: "Signed in",
  LOGIN_FAILED: "Failed sign-in",
  LOGOUT: "Signed out",
  UPLOAD_ACCEPTED: "Upload accepted",
  UPLOAD_REJECTED: "Upload rejected",
  USER_CREATED: "User added",
  USER_UPDATED: "User updated",
  USER_DELETED: "User deleted",
  USER_PASSWORD_RESET: "Password reset",
};

const GROUPS = [
  { value: "", label: "All activity" },
  { value: "LOG", label: "Sign-ins" },
  { value: "UPLOAD_", label: "Uploads" },
  { value: "USER_", label: "User changes" },
];

function describe({ action, details: d }: ActivityEntry): string {
  if (action === "UPLOAD_ACCEPTED") return `${d.fileName ?? ""}, ${plural(Number(d.rows ?? 0), "record")}`;
  if (action === "UPLOAD_REJECTED") return String(d.fileName ?? "");
  if (action.startsWith("USER_")) {
    const access = d.access ? `${ACCESS_LABELS[d.access as Access]} access` : null;
    return [d.name, d.email, access].filter(Boolean).join(", ");
  }
  return "";
}

export function ActivityTab() {
  const { data, error } = useLoad(loadActivity);
  const [group, setGroup] = useState("");
  const rows = data?.filter((a) => a.action.startsWith(group));

  return (
    <>
      <label className="mb-4 flex max-w-sm items-center gap-3">
        <span className="shrink-0 font-medium">Show</span>
        <select value={group} onChange={(e) => setGroup(e.target.value)} className="field">
          {GROUPS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
      </label>

      <DataTable
        headers={["When", "User", "Action", "Details"]}
        loading={!rows}
        error={error}
        empty={rows?.length === 0 ? "No activity to show." : null}
      >
        {rows?.map((a) => {
          const problem = a.action === "LOGIN_FAILED" || a.action === "UPLOAD_REJECTED";
          const details = describe(a);
          return (
            <tr key={a.id}>
              <td className="whitespace-nowrap max-md:font-semibold">{formatDateTime(a.createdAt)}</td>
              <td data-label="User">{a.userEmail ?? "Unknown"}</td>
              <td data-label="Action" className={problem ? "font-semibold text-danger" : "font-medium"}>
                {ACTION_LABELS[a.action] ?? a.action}
              </td>
              <td data-label={details ? "Details" : undefined} className="text-muted">
                {details}
              </td>
            </tr>
          );
        })}
      </DataTable>
    </>
  );
}
