import { useRef, useState, type DragEvent } from "react";
import { api, ApiError } from "../api";
import { IT_SUPPORT_CONTACT } from "../config";
import type { AuthUser, UploadResult } from "../types";
import { plural } from "../utils/format";
import { Dialog } from "./ui/Dialog";
import { DownloadIcon, UploadIcon } from "./ui/Icons";
import { Notice } from "./ui/Notice";
import { Spinner } from "./ui/Spinner";

interface UploadModalProps {
  user: AuthUser;
  onClose: () => void;
  /** Called after a file is accepted so the dashboard can reload its data. */
  onUploaded: () => void;
}

type Stage = "choose" | "uploading" | "result";

export function UploadModal({ user, onClose, onUploaded }: UploadModalProps) {
  const [stage, setStage] = useState<Stage>("choose");
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<UploadResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setFileName(file.name);
    setStage("uploading");
    setError("");
    try {
      const uploaded = await api.upload(file);
      setResult(uploaded);
      setStage("result");
      if (uploaded.status === "ACCEPTED") onUploaded();
    } catch (err) {
      // The user can act on 4xx messages (wrong type, too large). Others go to IT.
      const actionable = err instanceof ApiError && err.status >= 400 && err.status < 500;
      setError(
        actionable
          ? err.message
          : `Something went wrong while uploading. Please contact ${IT_SUPPORT_CONTACT}.`,
      );
      setStage("choose");
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <Dialog
      title={stage === "result" ? "Upload result" : "Upload data"}
      width="36rem"
      dismissible={stage !== "uploading"}
      onClose={onClose}
      footer={
        stage === "result" ? (
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setStage("choose")}>
              Upload another file
            </button>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              {result?.status === "ACCEPTED" ? "View dashboard" : "Close"}
            </button>
          </>
        ) : undefined
      }
    >
      {stage === "uploading" ? <Spinner label={`Checking ${fileName}…`} /> : null}
      {stage === "result" && result ? <ResultSummary result={result} /> : null}
      {stage === "choose" ? (
        <div className="space-y-6">
          {error ? <Notice kind="error">{error}</Notice> : null}

          <section>
            <h3 className="text-lg font-semibold">Step 1: Fill in the template</h3>
            <p className="mt-1 text-muted">
              Add one employee per row and keep the columns as they are.
              {user.departmentName ? ` You can only upload rows for ${user.departmentName}.` : null}
            </p>
            <a href={api.templateUrl} download className="btn btn-secondary mt-3">
              <DownloadIcon />
              Download template
            </a>
          </section>

          <section>
            <h3 className="text-lg font-semibold">Step 2: Upload the completed file</h3>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`mt-3 flex w-full flex-col items-center rounded-xl border-2 border-dashed px-5 py-8 text-center transition-colors ${
                dragging ? "border-brand bg-brand-soft" : "border-[#9db6c5] hover:border-brand hover:bg-brand-soft"
              }`}
            >
              <span className="text-brand">
                <UploadIcon size={32} />
              </span>
              <span className="mt-2 text-lg font-semibold text-brand-dark">Choose a file</span>
              <span className="text-muted max-sm:hidden">or drag it here</span>
              <span className="mt-1 text-muted">Excel or CSV, up to 5 MB</span>
            </button>
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) handleFile(file);
              }}
            />
            <p className="mt-3 text-muted">If any row has a problem, nothing is saved and we show you what to fix.</p>
          </section>
        </div>
      ) : null}
    </Dialog>
  );
}

function ResultSummary({ result }: { result: UploadResult }) {
  if (result.status === "ACCEPTED") {
    return (
      <div className="space-y-3">
        <Notice kind="ok">
          <p className="font-semibold">{plural(result.rowsProcessed, "record")} processed and saved</p>
          <p className="break-all">{result.fileName}</p>
        </Notice>
        {result.correctedCount > 0 ? (
          <p className="text-muted">
            We tidied capital letters in {plural(result.correctedCount, "row")}, for example “active” to “Active”.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Notice kind="error">
        <p className="font-semibold">
          {result.fileError
            ? "The file could not be used, so nothing was saved"
            : `${plural(result.rejected.length, "row")} to fix, so nothing was saved`}
        </p>
        <p>{result.fileError ?? <span className="break-all">{result.fileName}</span>}</p>
      </Notice>

      {result.rejected.length > 0 ? (
        <ul className="max-h-72 divide-y divide-line overflow-y-auto rounded-xl border border-line">
          {result.rejected.map((r) => (
            <li key={r.line} className="flex gap-4 px-4 py-3">
              <span className="w-16 shrink-0 font-semibold">Row {r.line}</span>
              <span className="min-w-0 break-words">{r.reason}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="text-muted">
        Correct the file and upload it again. If you need help, contact {IT_SUPPORT_CONTACT}.
      </p>
    </div>
  );
}
