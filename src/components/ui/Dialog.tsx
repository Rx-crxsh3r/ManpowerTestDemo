import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "./Icons";

interface DialogProps {
  title: string;
  description?: ReactNode;
  footer?: ReactNode;
  /** Maximum width from 640px up; phones always use the full width. */
  width?: string;
  /** False blocks Escape, the backdrop and the close button. */
  dismissible?: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Dialog({
  title,
  description,
  footer,
  width = "32rem",
  dismissible = true,
  onClose,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();

  // A layout effect closes the dialog before React removes it, so the browser
  // can return focus to the control that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="popup"
      style={{ "--popup-width": width } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        if (dismissible) onClose();
      }}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        if (dismissible) onClose();
      }}
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        // Both checks, so dragging a text selection outside does not close it.
        if (dismissible && pressedBackdrop.current && e.target === e.currentTarget) onClose();
      }}
    >
      <header className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 sm:px-6">
        <div className="min-w-0">
          <h2 id={titleId} className="text-xl font-semibold text-brand-deep">
            {title}
          </h2>
          {description ? <p className="mt-1 text-muted">{description}</p> : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          disabled={!dismissible}
          aria-label="Close"
          className="-mt-1.5 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-brand-soft hover:text-brand-deep disabled:opacity-40"
        >
          <CloseIcon />
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-1 pb-6 sm:px-6">{children}</div>
      {footer ? (
        <footer className="flex flex-col-reverse gap-2 border-t border-line px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          {footer}
        </footer>
      ) : null}
    </dialog>
  );
}
