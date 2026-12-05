/** Unique id like "r_lq2x9k_ab12" (time + random, so quick double taps never collide). */
export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}
