"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { DashboardCards } from "@/components/dashboard-cards";
import { MeasurementChart } from "@/components/measurement-chart";
import type { Measurement } from "@/lib/schema";

export default function DashboardPage() {
  const [rows, setRows] = useState<Measurement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/measurements", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Measurement[]) => setRows(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Resumo das suas medidas e plano atual.
          </p>
        </div>
        <Link href="/medidas" className={buttonVariants({ size: "lg" })}>
          Nova medição
        </Link>
      </div>

      {loading ? (
        <div className="text-sm text-muted-foreground">Carregando...</div>
      ) : (
        <>
          <DashboardCards rows={rows} />

          <Card>
            <CardHeader>
              <CardTitle>Evolução do peso</CardTitle>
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
              <CardTitle>Plano alimentar ativo</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Nenhum plano cadastrado. Configure em{" "}
              <Link href="/dieta" className="text-primary underline-offset-4 hover:underline">
                Dieta
              </Link>
              {" "}(disponível na Fase 2).
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
