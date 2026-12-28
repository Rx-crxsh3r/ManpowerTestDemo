import type { ReactNode } from "react";
import type { CountDatum } from "../../utils/workforce";

export interface ChartProps {
  data: CountDatum[];
  /** The selected category, or "All". */
  selected: string;
  onSelect: (name: string) => void;
}

export function ChartCard({ title, index, children }: { title: string; index: number; children: ReactNode }) {
  return (
    <section
      className="card flex animate-rise flex-col p-5"
      style={{ animationDelay: `${150 + index * 60}ms` }}
    >
      <h3 className="mb-4 text-lg font-semibold text-brand-deep">{title}</h3>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
    </section>
  );
}
