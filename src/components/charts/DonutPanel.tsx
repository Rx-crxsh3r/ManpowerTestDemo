import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "../Card";
import type { CountDatum } from "../../utils/aggregate";

interface DonutPanelProps {
  title: string;
  data: CountDatum[];
}

const CATEGORICAL_COLORS = [
  "#1F4E79",
  "#C0504D",
  "#9BBB59",
  "#8064A2",
  "#4BACC6",
  "#F79646",
];

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number }[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-[#1F2A37]">{payload[0].name}</p>
      <p className="text-slate-500">{payload[0].value} employees</p>
    </div>
  );
}

function renderLabel(props: { percent?: number }) {
  const percent = props.percent ?? 0;
  if (percent < 0.04) return "";
  return `${Math.round(percent * 100)}%`;
}

export function DonutPanel({ title, data }: DonutPanelProps) {
  const isEmpty = data.length === 0;

  return (
    <Card title={title} bodyClassName="p-4 pt-2">
      {isEmpty ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">
          No data for the current filters
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              stroke="#ffffff"
              strokeWidth={2}
              label={renderLabel}
              labelLine={false}
              isAnimationActive={false}
            >
              {data.map((entry, i) => (
                <Cell key={entry.name} fill={CATEGORICAL_COLORS[i % CATEGORICAL_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: "#1F2A37" }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
