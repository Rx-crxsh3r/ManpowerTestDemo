import { useState } from "react";
import type { AuthUser } from "../../types";
import { ActivityTab, UploadLogsTab } from "./LogsTabs";
import { UsersTab } from "./UsersTab";

type Tab = "users" | "uploads" | "activity";

const TABS: { id: Tab; label: string }[] = [
  { id: "users", label: "Users" },
  { id: "uploads", label: "Upload logs" },
  { id: "activity", label: "Activity log" },
];

export function SettingsPage({ user, onBack }: { user: AuthUser; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>("users");

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-1 text-xs font-medium text-[#1F4E79] hover:underline"
          >
            &larr; Back to dashboard
          </button>
          <h1 className="text-lg font-semibold text-[#1F2A37]">Settings</h1>
        </div>
        <div className="flex rounded-lg border border-slate-200 bg-white p-1 text-sm">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1.5 font-medium transition ${
                tab === t.id ? "bg-[#1F4E79] text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "users" ? <UsersTab currentUser={user} /> : null}
      {tab === "uploads" ? <UploadLogsTab /> : null}
      {tab === "activity" ? <ActivityTab /> : null}
    </main>
  );
}
