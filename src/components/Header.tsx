interface HeaderProps {
  onAddData: () => void;
  onLogout: () => void;
}

export function Header({ onAddData, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-[#1F4E79] shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/cepco-logo.jpg"
            alt="CEPCO"
            className="h-9 w-9 rounded-lg object-contain bg-white/95 p-0.5"
          />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">
              CEPCO Manpower Dashboard
            </p>
            <p className="text-xs text-white/60">Workforce Analytics &middot; Web</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Sign out
          </button>
          <button
            type="button"
            onClick={onAddData}
            title="Add data"
            aria-label="Add data"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F79646] text-xl font-semibold text-white shadow-md transition hover:brightness-105 active:scale-95"
          >
            +
          </button>
        </div>
      </div>
    </header>
  );
}
