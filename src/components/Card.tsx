import type { PropsWithChildren, ReactNode } from "react";

interface CardProps {
  title?: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Card({
  title,
  className = "",
  bodyClassName = "",
  children,
}: PropsWithChildren<CardProps>) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-150 hover:shadow-md ${className}`}
    >
      {title ? (
        <div className="border-b border-slate-100 px-4 py-3">
          <h3 className="text-sm font-semibold text-[#1F2A37]">{title}</h3>
        </div>
      ) : null}
      <div className={bodyClassName || "p-4"}>{children}</div>
    </div>
  );
}
