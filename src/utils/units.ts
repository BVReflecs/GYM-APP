import { ActiveWorkout, BodyWeightEntry, LoggedExercise, Routine, Unit, WorkoutLog } from '../types';

const LB_PER_KG = 2.20462;

/** Convert a weight between units, rounded to 0.5 (a common plate step). */
export function convertWeight(value: number, from: Unit, to: Unit): number {
  if (from === to || !value) return value;
  const raw = from === 'kg' ? value * LB_PER_KG : value / LB_PER_KG;
  return Math.round(raw * 2) / 2;
}

function convertExercises(exs: LoggedExercise[], from: Unit, to: Unit): LoggedExercise[] {
  return exs.map((ex) => ({
    ...ex,
    sets: ex.sets.map((s) => ({ ...s, weight: convertWeight(s.weight, from, to) })),
  }));
}

function volume(exs: LoggedExercise[]): number {
  return exs.reduce(
    (sum, ex) => sum + ex.sets.reduce((s, set) => s + (set.done ? set.weight * set.reps : 0), 0),
    0,
  );
}

export function convertLogs(logs: WorkoutLog[], from: Unit, to: Unit): WorkoutLog[] {
  return logs.map((l) => {
    const exercises = convertExercises(l.exercises, from, to);
    return { ...l, exercises, totalVolume: volume(exercises) };
  });
}

export function convertRoutines(routines: Routine[], from: Unit, to: Unit): Routine[] {
  return routines.map((r) => ({
    ...r,
    exercises: r.exercises.map((e) =>
      e.weight ? { ...e, weight: convertWeight(e.weight, from, to) } : e,
    ),
  }));
}

export function convertBodyWeights(entries: BodyWeightEntry[], from: Unit, to: Unit): BodyWeightEntry[] {
  // Body weight keeps one decimal instead of rounding to plate steps.
  return entries.map((e) => {
    if (from === to) return e;
    const raw = from === 'kg' ? e.weight * LB_PER_KG : e.weight / LB_PER_KG;
    return { ...e, weight: Math.round(raw * 10) / 10 };
  });
}

export function convertActive(a: ActiveWorkout | null, from: Unit, to: Unit): ActiveWorkout | null {
  return a ? { ...a, exercises: convertExercises(a.exercises, from, to) } : null;
}
