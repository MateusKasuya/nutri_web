import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Measurement } from "@/lib/schema";

function fmt(n: number | null | undefined, suffix = "") {
  if (n === null || n === undefined) return "—";
  return `${n.toFixed(1)}${suffix}`;
}

function delta(curr: number | null, prev: number | null) {
  if (curr === null || prev === null) return null;
  const d = curr - prev;
  if (Math.abs(d) < 0.05) return { value: 0, sign: "" as const };
  return { value: d, sign: d > 0 ? ("+" as const) : ("" as const) };
}

type Metric = {
  key: keyof Pick<Measurement, "weightKg" | "bodyFatPct" | "muscleMassKg">;
  label: string;
  unit: string;
  goodWhenDown?: boolean;
};

const METRICS: Metric[] = [
  { key: "weightKg", label: "Peso", unit: " kg" },
  { key: "bodyFatPct", label: "Gordura corporal", unit: "%", goodWhenDown: true },
  { key: "muscleMassKg", label: "Massa muscular", unit: " kg" },
];

export function DashboardCards({ rows }: { rows: Measurement[] }) {
  const sorted = [...rows].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0] ?? null;
  const previous = sorted[1] ?? null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {METRICS.map((m) => {
        const curr = latest ? latest[m.key] : null;
        const prev = previous ? previous[m.key] : null;
        const d = delta(curr ?? null, prev ?? null);
        const isPositive = d && d.value > 0;
        const isNegative = d && d.value < 0;
        const isGood =
          (m.goodWhenDown && isNegative) || (!m.goodWhenDown && isPositive);
        const isBad =
          (m.goodWhenDown && isPositive) || (!m.goodWhenDown && isNegative);

        return (
          <Card key={m.key}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {m.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold tabular-nums">
                {fmt(curr, m.unit)}
              </div>
              {d ? (
                <div
                  className={
                    "text-xs mt-1 tabular-nums " +
                    (isGood
                      ? "text-primary"
                      : isBad
                      ? "text-destructive"
                      : "text-muted-foreground")
                  }
                >
                  {d.value === 0
                    ? "Sem mudança"
                    : `${d.sign}${d.value.toFixed(1)}${m.unit} vs anterior`}
                </div>
              ) : (
                <div className="text-xs mt-1 text-muted-foreground">
                  {latest ? "Sem histórico para comparar" : "Sem dados"}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
