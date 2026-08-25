interface HeaderProps {
  onAddData: () => void;
  onLogout: () => void;
}

function LogoutIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function Header({ onAddData, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-[#1F4E79] shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img
            src="/cepco-logo.jpg"
            alt="CEPCO"
            className="h-9 w-9 shrink-0 rounded-lg bg-white/95 object-contain p-0.5"
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold text-white">
              CEPCO Manpower Dashboard
            </p>
            <p className="hidden truncate text-xs text-white/60 sm:block">
              Workforce Analytics &middot; Web
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white sm:px-3"
          >
            <LogoutIcon />
            <span className="hidden sm:inline">Sign out</span>
          </button>
          <button
            type="button"
            onClick={onAddData}
            title="Add data"
            aria-label="Add data"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F79646] text-xl font-semibold text-white shadow-md transition hover:brightness-105 active:scale-95"
          >
            +
          </button>
        </div>
      </div>
    </header>
  );
}
