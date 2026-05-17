import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { measurements } from "@/lib/schema";

function parseNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

export async function GET() {
  const rows = await db
    .select()
    .from(measurements)
    .orderBy(desc(measurements.date), desc(measurements.id));
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Corpo inválido" }, { status: 400 });
  }

  const date = typeof body.date === "string" && body.date.trim() ? body.date : null;
  if (!date) {
    return NextResponse.json({ error: "Data é obrigatória" }, { status: 400 });
  }

  const weightKg = parseNumber(body.weightKg);
  const bodyFatPct = parseNumber(body.bodyFatPct);
  const muscleMassKg = parseNumber(body.muscleMassKg);
  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes : null;

  if (weightKg === null && bodyFatPct === null && muscleMassKg === null) {
    return NextResponse.json(
      { error: "Informe ao menos uma medida (peso, BF% ou MM)" },
      { status: 400 },
    );
  }

  const [inserted] = await db
    .insert(measurements)
    .values({
      date,
      weightKg,
      bodyFatPct,
      muscleMassKg,
      notes,
      createdAt: new Date().toISOString(),
    })
    .returning();

  return NextResponse.json(inserted, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const idParam = searchParams.get("id");
  const id = idParam ? Number(idParam) : NaN;
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "id inválido" }, { status: 400 });
  }

  const result = await db
    .delete(measurements)
    .where(eq(measurements.id, id))
    .returning({ id: measurements.id });

  if (result.length === 0) {
    return NextResponse.json({ error: "Não encontrado" }, { status: 404 });
  }

  return NextResponse.json({ id });
}
