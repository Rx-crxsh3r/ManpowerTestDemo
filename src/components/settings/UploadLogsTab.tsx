import { useState } from "react";
import { api } from "../../api";
import { useLoad } from "../../hooks/useLoad";
import type { UploadLog } from "../../types";
import { formatDateTime, formatFileSize, formatNumber } from "../../utils/format";
import { Dialog } from "../ui/Dialog";
import { DownloadIcon } from "../ui/Icons";
import { StatusLabel } from "../ui/StatusLabel";
import { DataTable } from "./DataTable";

const loadUploads = () => api.uploadLogs().then((r) => r.uploads);

export function UploadLogsTab() {
  const { data, error } = useLoad(loadUploads);
  const [viewing, setViewing] = useState<UploadLog | null>(null);

  return (
    <>
      <DataTable
        headers={["Uploaded", "By", "Department", "File", "Result", "Records", "Original file"]}
        loading={!data}
        error={error}
        empty={data?.length === 0 ? "No files have been uploaded yet." : null}
      >
        {data?.map((u) => (
          <tr key={u.id}>
            <td className="whitespace-nowrap max-md:font-semibold">{formatDateTime(u.uploadedAt)}</td>
            <td data-label="By">
              <span>
                <span className="block">{u.uploadedByName}</span>
                <span className="block text-[0.9375rem] text-muted">{u.uploadedByEmail}</span>
              </span>
            </td>
            <td data-label="Department">{u.departmentName ?? "All departments"}</td>
            <td data-label="File">
              <span>
                <span className="block break-words md:max-w-64">{u.fileName}</span>
                <span className="block text-[0.9375rem] text-muted">{formatFileSize(u.fileSize)}</span>
              </span>
            </td>
            <td data-label="Result">
              <span>
                <StatusLabel ok={u.status === "ACCEPTED"}>
                  {u.status === "ACCEPTED" ? "Accepted" : "Rejected"}
                </StatusLabel>
                {u.status === "REJECTED" ? (
                  <button
                    type="button"
                    onClick={() => setViewing(u)}
                    className="block min-h-9 font-semibold text-brand-dark underline underline-offset-4"
                  >
                    See why
                  </button>
                ) : null}
              </span>
            </td>
            <td data-label="Records" className="tabular-nums">
              {formatNumber(u.rowsProcessed)}
            </td>
            <td>
              <a
                href={api.uploadFileUrl(u.id)}
                download
                aria-label={`Download ${u.fileName}`}
                className="btn btn-secondary max-md:mt-2"
              >
                <DownloadIcon size={18} />
                Download
              </a>
            </td>
          </tr>
        ))}
      </DataTable>

      {viewing ? (
        <Dialog
          title="Why this file was rejected"
          description={<span className="break-all">{viewing.fileName}</span>}
          width="36rem"
          onClose={() => setViewing(null)}
        >
          <ul className="divide-y divide-line rounded-xl border border-line">
            {viewing.errors.map((e, i) => (
              <li key={i} className="flex gap-4 px-4 py-3">
                {e.line > 0 ? <span className="w-16 shrink-0 font-semibold">Row {e.line}</span> : null}
                <span className="min-w-0 break-words">{e.reason}</span>
              </li>
            ))}
          </ul>
        </Dialog>
      ) : null}
    </>
  );
}
