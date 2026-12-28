import type { ReactNode } from "react";
import { AlertIcon, CheckIcon } from "./Icons";

export function Notice({ kind, children }: { kind: "ok" | "error"; children: ReactNode }) {
  const ok = kind === "ok";
  return (
    <div
      role={ok ? "status" : "alert"}
      className={`flex gap-3 rounded-lg px-4 py-3 ${ok ? "bg-ok-soft text-ok" : "bg-danger-soft text-danger"}`}
    >
      <span className="mt-0.5">{ok ? <CheckIcon /> : <AlertIcon />}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
