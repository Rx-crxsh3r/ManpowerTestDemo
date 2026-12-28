import type { ReactNode } from "react";

export function StatusLabel({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={`size-2.5 rounded-full ${ok ? "bg-brand" : "bg-amber"}`} />
      {children}
    </span>
  );
}
