"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Measurement } from "@/lib/schema";

type Props = {
  rows: Measurement[];
  metric: "weightKg" | "bodyFatPct" | "muscleMassKg";
  label: string;
  unit: string;
  color?: string;
};

function fmtDate(iso: string) {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export function MeasurementChart({
  rows,
  metric,
  label,
  unit,
  color = "var(--chart-1)",
}: Props) {
  const data = [...rows]
    .filter((r) => r[metric] !== null && r[metric] !== undefined)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((r) => ({
      date: fmtDate(r.date),
      value: r[metric] as number,
    }));

  if (data.length === 0) {
    return (
      <div className="text-sm text-muted-foreground py-8 text-center border border-dashed rounded-lg">
        Sem dados para {label}.
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={["auto", "auto"]}
            tickFormatter={(v: number) => `${v}${unit}`}
          />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value) => [`${value}${unit}`, label]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2.5}
            dot={{ r: 3, fill: color }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
