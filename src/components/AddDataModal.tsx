import { useRef, useState, type DragEvent } from "react";
import type { Employee, ValidationResult } from "../types";
import { parseSpreadsheetFile } from "../utils/parseFile";
import { validateSheet } from "../utils/validation";

interface AddDataModalProps {
  onClose: () => void;
  onAccept: (rows: Employee[]) => void;
}

type Stage = "idle" | "parsing" | "error" | "result";

export function AddDataModal({ onClose, onAccept }: AddDataModalProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [appended, setAppended] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setFileName(file.name);
    setStage("parsing");
    setErrorMessage("");
    try {
      const sheet = await parseSpreadsheetFile(file);
      if (sheet.header.length === 0) {
        setErrorMessage("That file appears to be empty. Please choose a file with a header row and at least one data row.");
        setStage("error");
        return;
      }
      const validation = validateSheet(sheet);
      setResult(validation);
      setStage("result");
      setDetailsOpen(false);
      if (validation.accepted.length > 0) {
        onAccept(validation.accepted);
        setAppended(true);
      }
    } catch {
      setErrorMessage("Couldn't read that file. Please upload a valid .xlsx or .csv file.");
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
    setAppended(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-[#1F2A37]">Add data</h2>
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
              <p className="mb-3 text-sm text-slate-500">
                Upload a .xlsx or .csv file matching the 15-column Employee Data
                schema. Rows with minor formatting issues (typos, casing,
                whitespace) are auto-corrected; rows missing required data are
                flagged.
              </p>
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
              {stage === "error" ? (
                <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-[#C0504D]">
                  {errorMessage}
                </p>
              ) : null}
            </>
          ) : null}

          {stage === "parsing" ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#1F4E79]" />
              <p className="mt-3 text-sm text-slate-500">Validating {fileName}&hellip;</p>
            </div>
          ) : null}

          {stage === "result" && result ? (
            <ResultSummary
              fileName={fileName}
              result={result}
              appended={appended}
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
  fileName,
  result,
  appended,
  detailsOpen,
  onToggleDetails,
  onUploadAnother,
  onDone,
}: {
  fileName: string;
  result: ValidationResult;
  appended: boolean;
  detailsOpen: boolean;
  onToggleDetails: () => void;
  onUploadAnother: () => void;
  onDone: () => void;
}) {
  const acceptedCount = result.accepted.length;
  const rejectedCount = result.rejected.length;
  const allPassed = rejectedCount === 0 && acceptedCount > 0;
  const allFailed = acceptedCount === 0;

  const bannerClass = allFailed
    ? "bg-red-50 text-[#C0504D] border-red-100"
    : allPassed
      ? "bg-green-50 text-[#5c7a2c] border-green-100"
      : "bg-amber-50 text-[#8a5a10] border-amber-100";

  return (
    <div>
      <p className="mb-3 truncate text-xs text-slate-400">{fileName}</p>

      <div className={`rounded-lg border px-3 py-3 text-sm ${bannerClass}`}>
        {allFailed ? (
          <p className="font-medium">
            No rows could be added. All {rejectedCount} row
            {rejectedCount === 1 ? "" : "s"} were rejected due to missing or
            corrupted data.
          </p>
        ) : allPassed ? (
          <p className="font-medium">{acceptedCount} rows added successfully.</p>
        ) : (
          <p className="font-medium">
            {acceptedCount} row{acceptedCount === 1 ? "" : "s"} added.{" "}
            {rejectedCount} line{rejectedCount === 1 ? "" : "s"}{" "}
            {rejectedCount === 1 ? "was" : "were"} not accepted due to missing
            or corrupted data:{" "}
            <button
              type="button"
              onClick={onToggleDetails}
              className="font-semibold underline decoration-dotted underline-offset-2"
            >
              Lines {result.rejected.map((r) => r.line).join(", ")}
            </button>
          </p>
        )}

        {result.correctedCount > 0 ? (
          <p className="mt-1 text-xs opacity-80">
            {result.correctedCount} accepted row
            {result.correctedCount === 1 ? "" : "s"} had minor values
            auto-corrected (casing, whitespace, or small typos).
          </p>
        ) : null}
      </div>

      {rejectedCount > 0 && (detailsOpen || allFailed) ? (
        <div className="mt-3 max-h-56 overflow-y-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 text-slate-500">
              <tr>
                <th className="px-3 py-2 font-medium">Line</th>
                <th className="px-3 py-2 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {result.rejected.map((r) => (
                <tr key={r.line} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-[#1F2A37]">{r.line}</td>
                  <td className="px-3 py-2 text-slate-500">{r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : rejectedCount > 0 && !allFailed ? (
        <button
          type="button"
          onClick={onToggleDetails}
          className="mt-2 text-xs font-medium text-[#1F4E79] hover:underline"
        >
          Show details
        </button>
      ) : null}

      {appended ? (
        <p className="mt-3 text-xs text-slate-400">
          Accepted rows have been added to the dashboard.
        </p>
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
