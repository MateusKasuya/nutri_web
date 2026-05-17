"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MeasurementForm } from "@/components/measurement-form";
import { MeasurementTable } from "@/components/measurement-table";
import { MeasurementChart } from "@/components/measurement-chart";
import type { Measurement } from "@/lib/schema";

export default function MedidasPage() {
  const [rows, setRows] = useState<Measurement[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const res = await fetch("/api/measurements", { cache: "no-store" });
    if (res.ok) {
      const data: Measurement[] = await res.json();
      setRows(data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Medidas</h1>
        <p className="text-muted-foreground">
          Registre e acompanhe a evolução das suas medidas corporais.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nova medição</CardTitle>
          <CardDescription>
            Preencha ao menos um dos campos de medida.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MeasurementForm onCreated={load} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Peso</CardTitle>
          </CardHeader>
          <CardContent>
            <MeasurementChart
              rows={rows}
              metric="weightKg"
              label="Peso"
              unit=" kg"
              color="var(--chart-1)"
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Gordura corporal</CardTitle>
          </CardHeader>
          <CardContent>
            <MeasurementChart
              rows={rows}
              metric="bodyFatPct"
              label="BF"
              unit="%"
              color="var(--chart-3)"
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Massa muscular</CardTitle>
          </CardHeader>
          <CardContent>
            <MeasurementChart
              rows={rows}
              metric="muscleMassKg"
              label="MM"
              unit=" kg"
              color="var(--chart-4)"
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-sm text-muted-foreground py-8 text-center">
              Carregando...
            </div>
          ) : (
            <MeasurementTable rows={rows} onDeleted={load} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
