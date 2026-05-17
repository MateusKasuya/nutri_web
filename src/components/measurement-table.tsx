"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import type { Measurement } from "@/lib/schema";

function fmt(n: number | null | undefined, suffix = "") {
  if (n === null || n === undefined) return "—";
  return `${n.toFixed(1)}${suffix}`;
}

function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

type Props = {
  rows: Measurement[];
  onDeleted?: () => void;
};

export function MeasurementTable({ rows, onDeleted }: Props) {
  async function handleDelete(id: number) {
    if (!confirm("Deletar esta medição?")) return;
    const res = await fetch(`/api/measurements?id=${id}`, { method: "DELETE" });
    if (res.ok) onDeleted?.();
  }

  if (rows.length === 0) {
    return (
      <div className="text-sm text-muted-foreground py-8 text-center border border-dashed rounded-lg">
        Nenhuma medição registrada ainda.
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead className="text-right">Peso</TableHead>
            <TableHead className="text-right">BF%</TableHead>
            <TableHead className="text-right">MM</TableHead>
            <TableHead>Notas</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{fmtDate(r.date)}</TableCell>
              <TableCell className="text-right tabular-nums">
                {fmt(r.weightKg, " kg")}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {fmt(r.bodyFatPct, "%")}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {fmt(r.muscleMassKg, " kg")}
              </TableCell>
              <TableCell className="text-muted-foreground max-w-xs truncate">
                {r.notes ?? ""}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(r.id)}
                  aria-label="Deletar"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
