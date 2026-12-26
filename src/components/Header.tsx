import { useEffect, useRef, useState, type ReactNode } from "react";
import { ACCESS_LABELS, type AuthUser } from "../types";

interface HeaderProps {
  user: AuthUser;
  /** Shown only to users who can upload. */
  onUpload?: () => void;
  /** Shown only to admins. */
  onOpenSettings?: () => void;
  onGoHome: () => void;
  onLogout: () => void;
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const UploadIcon = () => (
  <Icon>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </Icon>
);

const SettingsIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Icon>
);

const UserIcon = () => (
  <Icon>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

const LogoutIcon = () => (
  <Icon>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);

const iconButtonClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white active:scale-95";

export function Header({ user, onUpload, onOpenSettings, onGoHome, onLogout }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const departmentLabel = user.departmentName ?? "All Departments";

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-[#1F4E79] shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex min-w-0 items-center gap-2.5 text-left sm:gap-3"
        >
          <img
            src="/cepco-logo.jpg"
            alt="CEPCO"
            className="h-9 w-9 shrink-0 rounded-lg bg-white/95 object-contain p-0.5"
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold text-white">CEPCO Manpower Dashboard</p>
            <p className="hidden truncate text-xs text-white/60 sm:block">
              Operational Excellence &middot; Workforce Analytics
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {onUpload ? (
            <button
              type="button"
              onClick={onUpload}
              title="Upload data"
              aria-label="Upload data"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F79646] text-white shadow-md transition hover:brightness-105 active:scale-95"
            >
              <UploadIcon />
            </button>
          ) : null}

          {onOpenSettings ? (
            <button
              type="button"
              onClick={onOpenSettings}
              title="Settings"
              aria-label="Settings"
              className={iconButtonClass}
            >
              <SettingsIcon />
            </button>
          ) : null}

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              title={user.name}
              className="flex flex-col items-center rounded-lg px-2 py-0.5 text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <UserIcon />
              </span>
              <span className="mt-0.5 max-w-[9rem] truncate text-[11px] font-medium leading-tight">
                {departmentLabel}
              </span>
            </button>

            {menuOpen ? (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white text-sm shadow-lg"
              >
                <div className="border-b border-slate-100 px-4 py-3">
                  <p className="truncate font-semibold text-[#1F2A37]">{user.name}</p>
                  <p className="truncate text-xs text-slate-500">{user.email}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {departmentLabel} &middot; {ACCESS_LABELS[user.access]}
                  </p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-slate-600 transition hover:bg-slate-50"
                >
                  <LogoutIcon />
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
