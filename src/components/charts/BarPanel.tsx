import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "../Card";
import type { CountDatum } from "../../utils/aggregate";

interface BarPanelProps {
  title: string;
  data: CountDatum[];
  color?: string;
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-[#1F2A37]">{label}</p>
      <p className="text-slate-500">{payload[0].value} employees</p>
    </div>
  );
}

export function BarPanel({ title, data, color = "#1F4E79" }: BarPanelProps) {
  const isEmpty = data.length === 0;

  return (
    <Card title={title} bodyClassName="p-4 pt-2">
      {isEmpty ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">
          No data for the current filters
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 16, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeWidth={1} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              interval={0}
              angle={data.length > 5 ? -20 : 0}
              textAnchor={data.length > 5 ? "end" : "middle"}
              height={data.length > 5 ? 46 : 26}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              width={30}
            />
            <Tooltip cursor={{ fill: "rgba(31,78,121,0.06)" }} content={<ChartTooltip />} />
            <Bar
              dataKey="value"
              fill={color}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
