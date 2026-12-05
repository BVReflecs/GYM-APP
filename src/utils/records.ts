import { PersonalRecord, WorkoutLog } from '../types';

interface SetLike {
  weight: number;
  reps: number;
}

/**
 * Score used to compare two sets. Weighted sets compare by volume
 * (weight × reps); bodyweight sets (weight 0) compare by reps, so exercises
 * like pull-ups or planks still get meaningful records.
 */
export function setScore(s: SetLike): number {
  return s.weight > 0 ? s.weight * s.reps : s.reps;
}

/** True when `a` is a better set than `b` (heavier first, then more reps). */
function isHeavier(a: SetLike, b: SetLike): boolean {
  return a.weight > b.weight || (a.weight === b.weight && a.reps > b.reps);
}

/** Derive per-exercise personal records from the full workout history. */
export function computeRecords(logs: WorkoutLog[]): Record<string, PersonalRecord> {
  const records: Record<string, PersonalRecord> = {};
  // Oldest -> newest so "last" ends up being the most recent session.
  const ordered = [...logs].sort((a, b) => a.date - b.date);

  for (const log of ordered) {
    for (const ex of log.exercises) {
      // Best performed set within this session (by score).
      let sessionBest: SetLike | null = null;
      // Heaviest set within this session (weight first, then reps at that weight).
      let sessionHeaviest: SetLike | null = null;
      for (const s of ex.sets) {
        if (!s.done) continue;
        if (!sessionBest || setScore(s) > setScore(sessionBest)) sessionBest = s;
        if (!sessionHeaviest || isHeavier(s, sessionHeaviest)) sessionHeaviest = s;
      }
      if (!sessionBest || !sessionHeaviest) continue; // nothing completed

      const prev = records[ex.exerciseId];
      // Keep weight and reps of the heaviest set together (never mix sets).
      const heaviest =
        !prev || isHeavier(sessionHeaviest, { weight: prev.bestWeight, reps: prev.bestReps })
          ? sessionHeaviest
          : { weight: prev.bestWeight, reps: prev.bestReps };

      records[ex.exerciseId] = {
        exerciseId: ex.exerciseId,
        bestWeight: heaviest.weight,
        bestReps: heaviest.reps,
        bestSetVolume: Math.max(prev?.bestSetVolume ?? 0, setScore(sessionBest)),
        // Always overwrite "last" with this (chronologically later) session.
        lastWeight: sessionBest.weight,
        lastReps: sessionBest.reps,
        date: log.date,
      };
    }
  }
  return records;
}
