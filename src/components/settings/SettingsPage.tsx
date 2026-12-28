import { useState } from "react";
import type { AuthUser } from "../../types";
import { BackIcon } from "../ui/Icons";
import { ActivityTab } from "./ActivityTab";
import { UploadLogsTab } from "./UploadLogsTab";
import { UsersTab } from "./UsersTab";

type Tab = "users" | "uploads" | "activity";

const TABS: { id: Tab; label: string }[] = [
  { id: "users", label: "Users" },
  { id: "uploads", label: "Uploads" },
  { id: "activity", label: "Activity" },
];

export function SettingsPage({ user, onBack }: { user: AuthUser; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>("users");

  return (
    <main className="mx-auto max-w-[1400px] px-4 pt-4 pb-24 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="flex min-h-11 items-center gap-2 font-semibold text-brand-dark underline-offset-4 hover:underline"
      >
        <BackIcon />
        Back to dashboard
      </button>
      <h1 className="mt-1 text-3xl font-semibold text-brand-deep">Settings</h1>

      <nav aria-label="Settings sections" className="mt-4 mb-5 flex gap-1 border-b border-line sm:gap-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id ? "page" : undefined}
            className={`-mb-px min-h-12 border-b-[3px] px-3 text-lg transition-colors ${
              tab === t.id
                ? "border-brand font-semibold text-brand-deep"
                : "border-transparent text-muted hover:border-brand-pale hover:text-brand-deep"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "users" ? <UsersTab currentUser={user} /> : null}
      {tab === "uploads" ? <UploadLogsTab /> : null}
      {tab === "activity" ? <ActivityTab /> : null}
    </main>
  );
}
