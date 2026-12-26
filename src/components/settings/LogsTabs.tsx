import { useEffect, useState, type ReactNode } from "react";
import { api, ApiError } from "../../api";
import type { ActivityEntry, UploadLog } from "../../types";
import { formatDateTime, formatFileSize } from "../../utils/format";

function useLoad<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    loader()
      .then(setData)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Could not load the log."));
  }, [loader]);
  return { data, error };
}

function TableShell({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-slate-50 text-xs text-slate-500">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function StatusRow({ colSpan, text, error }: { colSpan: number; text: string; error?: boolean }) {
  return (
    <tr>
      <td colSpan={colSpan} className={`px-4 py-8 text-center ${error ? "text-[#C0504D]" : "text-slate-400"}`}>
        {text}
      </td>
    </tr>
  );
}

const loadUploads = () => api.uploadLogs().then((r) => r.uploads);
const loadActivity = () => api.activity().then((r) => r.activity);

export function UploadLogsTab() {
  const { data, error } = useLoad(loadUploads);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <TableShell headers={["Uploaded", "By", "Department", "File", "Status", "Records", ""]}>
      {error ? (
        <StatusRow colSpan={7} text={error} error />
      ) : !data ? (
        <StatusRow colSpan={7} text="Loading…" />
      ) : data.length === 0 ? (
        <StatusRow colSpan={7} text="No uploads yet." />
      ) : (
        data.map((u: UploadLog) => (
          <UploadRow
            key={u.id}
            upload={u}
            expanded={expanded === u.id}
            onToggle={() => setExpanded(expanded === u.id ? null : u.id)}
          />
        ))
      )}
    </TableShell>
  );
}

function UploadRow({
  upload: u,
  expanded,
  onToggle,
}: {
  upload: UploadLog;
  expanded: boolean;
  onToggle: () => void;
}) {
  const accepted = u.status === "ACCEPTED";
  return (
    <>
      <tr className="border-t border-slate-100 align-top">
        <td className="px-4 py-2.5 whitespace-nowrap text-slate-600">{formatDateTime(u.uploadedAt)}</td>
        <td className="px-4 py-2.5">
          <p className="font-medium text-[#1F2A37]">{u.uploadedByName}</p>
          <p className="text-xs text-slate-400">{u.uploadedByEmail}</p>
        </td>
        <td className="px-4 py-2.5 text-slate-600">{u.departmentName ?? "All departments"}</td>
        <td className="px-4 py-2.5">
          <p className="max-w-[14rem] truncate text-slate-600" title={u.fileName}>
            {u.fileName}
          </p>
          <p className="text-xs text-slate-400">{formatFileSize(u.fileSize)}</p>
        </td>
        <td className="px-4 py-2.5">
          {accepted ? (
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-[#5c7a2c]">
              Accepted
            </span>
          ) : (
            <button
              type="button"
              onClick={onToggle}
              className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-[#C0504D] hover:underline"
            >
              Rejected {expanded ? "▴" : "▾"}
            </button>
          )}
        </td>
        <td className="px-4 py-2.5 text-slate-600">{u.rowsProcessed}</td>
        <td className="px-4 py-2.5 text-right">
          <a
            href={api.uploadFileUrl(u.id)}
            download
            className="rounded px-2 py-1 text-xs font-medium text-[#1F4E79] hover:bg-[#1F4E79]/5"
          >
            Download file
          </a>
        </td>
      </tr>
      {expanded && !accepted ? (
        <tr className="bg-red-50/40">
          <td colSpan={7} className="px-4 py-2">
            <ul className="max-h-48 space-y-1 overflow-y-auto text-xs text-slate-600">
              {u.errors.map((e, i) => (
                <li key={i}>
                  {e.line > 0 ? <span className="font-semibold">Line {e.line}: </span> : null}
                  {e.reason}
                </li>
              ))}
            </ul>
          </td>
        </tr>
      ) : null}
    </>
  );
}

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

function describe(entry: ActivityEntry): string {
  const d = entry.details;
  if (entry.action.startsWith("UPLOAD_")) return `${d.fileName ?? ""} (${d.rows ?? 0} records)`;
  if (entry.action.startsWith("USER_")) {
    const parts = [d.email, d.access, d.name].filter(Boolean);
    return parts.join(" · ");
  }
  return "";
}

export function ActivityTab() {
  const { data, error } = useLoad(loadActivity);

  return (
    <TableShell headers={["When", "User", "Action", "Details"]}>
      {error ? (
        <StatusRow colSpan={4} text={error} error />
      ) : !data ? (
        <StatusRow colSpan={4} text="Loading…" />
      ) : data.length === 0 ? (
        <StatusRow colSpan={4} text="No activity yet." />
      ) : (
        data.map((a) => (
          <tr key={a.id} className="border-t border-slate-100">
            <td className="px-4 py-2.5 whitespace-nowrap text-slate-600">{formatDateTime(a.createdAt)}</td>
            <td className="px-4 py-2.5 text-slate-600">{a.userEmail ?? "-"}</td>
            <td
              className={`px-4 py-2.5 font-medium ${
                a.action === "LOGIN_FAILED" || a.action === "UPLOAD_REJECTED"
                  ? "text-[#C0504D]"
                  : "text-[#1F2A37]"
              }`}
            >
              {ACTION_LABELS[a.action] ?? a.action}
            </td>
            <td className="px-4 py-2.5 text-xs text-slate-500">{describe(a)}</td>
          </tr>
        ))
      )}
    </TableShell>
  );
}
