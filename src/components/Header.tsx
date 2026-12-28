import { useEffect, useRef, useState } from "react";
import { ACCESS_LABELS, type AuthUser } from "../types";
import { HelpIcon, LogoutIcon, SettingsIcon, UploadIcon, UserIcon } from "./ui/Icons";

interface HeaderProps {
  user: AuthUser;
  /** Omitted for users who cannot upload. */
  onUpload?: () => void;
  /** Omitted for users who are not admins. */
  onOpenSettings?: () => void;
  onOpenHelp: () => void;
  onGoHome: () => void;
  onLogout: () => void;
}

const menuItemClass =
  "flex min-h-12 w-full items-center gap-3 px-5 text-left transition-colors hover:bg-brand-soft";

export function Header({ user, onUpload, onOpenSettings, onOpenHelp, onGoHome, onLogout }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const department = user.departmentName ?? "All Departments";

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Focus moves to the menu button first so popups can return it there.
  function choose(action: () => void) {
    menuButtonRef.current?.focus();
    setMenuOpen(false);
    action();
  }

  return (
    <header className="relative z-20 border-b border-line bg-white sm:sticky sm:top-0">
      <div className="mx-auto flex h-[4.75rem] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="CEPCO Manpower Dashboard, go to dashboard"
          className="flex min-w-0 items-center gap-3 rounded-lg text-left sm:gap-4"
        >
          <img src="/cepco-logo.svg" alt="" className="h-13 w-auto shrink-0" />
          <span className="min-w-0 leading-tight max-[359px]:hidden">
            <span className="block text-base font-semibold text-brand-deep sm:text-xl">Manpower Dashboard</span>
            <span className="hidden text-muted sm:block">Operational Excellence</span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {onUpload ? (
            <button type="button" onClick={onUpload} aria-label="Upload data" className="btn btn-primary max-sm:px-3">
              <UploadIcon />
              <span className="max-sm:hidden">Upload data</span>
            </button>
          ) : null}
          {onOpenSettings ? (
            <button type="button" onClick={onOpenSettings} className="btn btn-secondary max-md:hidden">
              <SettingsIcon />
              Settings
            </button>
          ) : null}

          <div className="relative" ref={menuRef}>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={`Account menu: ${user.name}, ${department}`}
              className="flex flex-col items-center rounded-lg px-1 py-1 text-brand-deep transition-colors hover:bg-brand-soft sm:px-2"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                <UserIcon />
              </span>
              <span className="mt-0.5 max-w-28 truncate text-sm leading-tight font-medium sm:max-w-44">
                {department}
              </span>
            </button>

            {menuOpen ? (
              <div className="absolute right-0 mt-2 w-[min(19rem,calc(100vw-2rem))] animate-rise overflow-hidden rounded-xl border border-line bg-white pb-2 shadow-lift">
                <div className="border-b border-line px-5 py-4">
                  <p className="text-lg font-semibold text-brand-deep">{user.name}</p>
                  <p className="break-all text-muted">{user.email}</p>
                  <p className="mt-2">
                    {department}, {ACCESS_LABELS[user.access].toLowerCase()} access
                  </p>
                </div>
                <div className="pt-2">
                  {onOpenSettings ? (
                    <button
                      type="button"
                      onClick={() => choose(onOpenSettings)}
                      className={`${menuItemClass} md:hidden`}
                    >
                      <SettingsIcon />
                      Settings
                    </button>
                  ) : null}
                  <button type="button" onClick={() => choose(onOpenHelp)} className={menuItemClass}>
                    <HelpIcon />
                    How to use this dashboard
                  </button>
                  <button type="button" onClick={() => choose(onLogout)} className={menuItemClass}>
                    <LogoutIcon />
                    Sign out
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
