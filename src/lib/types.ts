export type { Measurement, NewMeasurement } from "./schema";

export type MeasurementInput = {
  date: string;
  weightKg?: number | null;
  bodyFatPct?: number | null;
  muscleMassKg?: number | null;
  notes?: string | null;
};
