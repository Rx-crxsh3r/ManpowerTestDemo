import { useEffect } from "react";
import { CheckIcon, CloseIcon } from "./Icons";

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 6000);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md animate-rise items-center gap-3 rounded-xl bg-brand-deep py-2 pr-2 pl-4 text-white shadow-lift"
    >
      <CheckIcon />
      <p className="flex-1">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss message"
        className="flex size-11 items-center justify-center rounded-lg transition-colors hover:bg-white/10"
      >
        <CloseIcon size={18} />
      </button>
    </div>
  );
}
