import { Unit } from '../types';

/**
 * Parse a number typed by the user. Accepts "," or "." as decimal separator.
 * Returns 0 for empty or invalid input.
 */
export function parseDecimal(text: string): number {
  const n = parseFloat(text.replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** "135 lb × 12" for weighted sets, "12 reps" for bodyweight sets. */
export function formatSet(weight: number, reps: number, unit: Unit): string {
  return weight > 0 ? `${weight} ${unit} × ${reps}` : `${reps} reps`;
}

/** Short target for next session: same weight, one more rep. */
export function formatTarget(weight: number, reps: number, unit?: Unit): string {
  const r = reps + 1;
  if (weight <= 0) return `${r} reps`;
  return unit ? `${weight} ${unit} × ${r}` : `${weight} × ${r}`;
}

/** 1234 -> "1.2k", 950 -> "950". */
export function formatVolume(v: number): string {
  return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(Math.round(v));
}
