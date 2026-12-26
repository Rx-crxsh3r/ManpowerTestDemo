import { useRef, useState, type DragEvent } from "react";
import { api, ApiError } from "../api";
import { IT_SUPPORT_CONTACT } from "../config";
import type { AuthUser, UploadResult } from "../types";

interface UploadModalProps {
  user: AuthUser;
  onClose: () => void;
  /** Called after a file is accepted so the dashboard can reload its data. */
  onUploaded: () => void;
}

type Stage = "idle" | "uploading" | "error" | "result";

export function UploadModal({ user, onClose, onUploaded }: UploadModalProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<UploadResult | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setFileName(file.name);
    setStage("uploading");
    setErrorMessage("");
    try {
      const uploaded = await api.upload(file);
      setResult(uploaded);
      setDetailsOpen(false);
      setStage("result");
      if (uploaded.status === "ACCEPTED") onUploaded();
    } catch (err) {
      // 4xx messages (wrong file type, too large) are actionable by the user;
      // anything else is a server or network problem for IT.
      const actionable = err instanceof ApiError && err.status >= 400 && err.status < 500;
      setErrorMessage(
        actionable
          ? err.message
          : `Something went wrong while uploading. Please reach out to ${IT_SUPPORT_CONTACT}.`,
      );
      setStage("error");
    }
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function resetToIdle() {
    setStage("idle");
    setFileName("");
    setResult(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-[#1F2A37]">Upload data</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            &#10005;
          </button>
        </div>

        <div className="px-5 py-5">
          {stage === "idle" || stage === "error" ? (
            <>
              <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm">
                <p className="font-medium text-[#1F2A37]">1. Download the template</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Fill in the Employee Data sheet without changing its columns.
                  {user.departmentName
                    ? ` Only rows for ${user.departmentName} can be uploaded.`
                    : null}
                </p>
                <a
                  href={api.templateUrl}
                  download
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#1F4E79]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1F4E79] transition hover:bg-[#1F4E79]/5"
                >
                  &#8595; Download template (.xlsx)
                </a>
              </div>

              <p className="mb-2 text-sm font-medium text-[#1F2A37]">2. Upload the completed file</p>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                onClick={() => inputRef.current?.click()}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${
                  isDragging
                    ? "border-[#1F4E79] bg-[#1F4E79]/5"
                    : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                }`}
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1F4E79]/10 text-[#1F4E79]">
                  &#8593;
                </div>
                <p className="text-sm font-medium text-[#1F2A37]">
                  Drag and drop a file here, or click to browse
                </p>
                <p className="mt-1 text-xs text-slate-400">.xlsx or .csv</p>
                <input
                  ref={inputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                If any row has a problem, the whole file is rejected and nothing is saved.
              </p>
              {stage === "error" ? (
                <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-[#C0504D]">
                  {errorMessage}
                </p>
              ) : null}
            </>
          ) : null}

          {stage === "uploading" ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#1F4E79]" />
              <p className="mt-3 text-sm text-slate-500">Processing {fileName}&hellip;</p>
            </div>
          ) : null}

          {stage === "result" && result ? (
            <ResultSummary
              result={result}
              detailsOpen={detailsOpen}
              onToggleDetails={() => setDetailsOpen((v) => !v)}
              onUploadAnother={resetToIdle}
              onDone={onClose}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ResultSummary({
  result,
  detailsOpen,
  onToggleDetails,
  onUploadAnother,
  onDone,
}: {
  result: UploadResult;
  detailsOpen: boolean;
  onToggleDetails: () => void;
  onUploadAnother: () => void;
  onDone: () => void;
}) {
  const accepted = result.status === "ACCEPTED";
  const rejectedRows = result.status === "REJECTED" ? result.rejected : [];

  return (
    <div>
      <p className="mb-3 truncate text-xs text-slate-400">{result.fileName}</p>

      <div
        className={`rounded-lg border px-3 py-3 text-sm ${
          accepted
            ? "border-green-100 bg-green-50 text-[#5c7a2c]"
            : "border-red-100 bg-red-50 text-[#C0504D]"
        }`}
      >
        {result.status === "ACCEPTED" ? (
          <>
            <p className="font-medium">
              {result.rowsProcessed} record{result.rowsProcessed === 1 ? "" : "s"} processed and
              saved.
            </p>
            {result.correctedCount > 0 ? (
              <p className="mt-1 text-xs opacity-80">
                {result.correctedCount} row{result.correctedCount === 1 ? "" : "s"} had letter
                casing tidied (e.g. "active" saved as "Active").
              </p>
            ) : null}
          </>
        ) : result.fileError ? (
          <p className="font-medium">File rejected, nothing was saved. {result.fileError}</p>
        ) : (
          <p className="font-medium">
            File rejected, nothing was saved. {rejectedRows.length} line
            {rejectedRows.length === 1 ? " has" : "s have"} missing or invalid data:{" "}
            <button
              type="button"
              onClick={onToggleDetails}
              className="font-semibold underline decoration-dotted underline-offset-2"
            >
              Lines {rejectedRows.map((r) => r.line).join(", ")}
            </button>
          </p>
        )}

        {!accepted ? (
          <p className="mt-2 text-xs opacity-90">
            Please fix the file and upload it again. If you need help, reach out to{" "}
            {IT_SUPPORT_CONTACT}.
          </p>
        ) : null}
      </div>

      {rejectedRows.length > 0 && detailsOpen ? (
        <div className="mt-3 max-h-56 overflow-y-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 text-slate-500">
              <tr>
                <th className="px-3 py-2 font-medium">Line</th>
                <th className="px-3 py-2 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {rejectedRows.map((r) => (
                <tr key={r.line} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-[#1F2A37]">{r.line}</td>
                  <td className="px-3 py-2 text-slate-500">{r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : rejectedRows.length > 0 ? (
        <button
          type="button"
          onClick={onToggleDetails}
          className="mt-2 text-xs font-medium text-[#1F4E79] hover:underline"
        >
          Show details
        </button>
      ) : null}

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={onUploadAnother}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Upload another file
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg bg-[#1F4E79] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5a]"
        >
          Done
        </button>
      </div>
    </div>
  );
}
