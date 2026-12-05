import { describe, expect, it } from '@jest/globals';
import { computeRecords, setScore } from '../records';
import { WorkoutLog } from '../../types';

const log = (date: number, sets: [number, number, boolean?][], exerciseId = 'bench'): WorkoutLog => ({
  id: `w_${date}`,
  routineId: 'r',
  routineName: 'R',
  date,
  totalVolume: 0,
  exercises: [{ exerciseId, sets: sets.map(([weight, reps, done = true]) => ({ weight, reps, done })) }],
});

describe('computeRecords', () => {
  it('keeps weight and reps of the heaviest set together', () => {
    // Session 1: light weight, many reps. Session 2: heavier, fewer reps.
    const r = computeRecords([log(1, [[100, 15]]), log(2, [[135, 5]])]).bench;
    expect(r.bestWeight).toBe(135);
    expect(r.bestReps).toBe(5); // was wrongly 15 before (mixed sets)
  });

  it('uses the most recent session as the target to beat', () => {
    const r = computeRecords([log(2, [[135, 8]]), log(1, [[140, 3]])]).bench;
    expect(r.lastWeight).toBe(135);
    expect(r.lastReps).toBe(8);
    expect(r.bestWeight).toBe(140);
    expect(r.bestReps).toBe(3);
  });

  it('ignores sets that were not completed', () => {
    const r = computeRecords([log(1, [[200, 10, false], [100, 10]])]).bench;
    expect(r.bestWeight).toBe(100);
  });

  it('skips exercises with no completed sets', () => {
    expect(computeRecords([log(1, [[100, 10, false]])]).bench).toBeUndefined();
  });

  it('tracks reps for bodyweight exercises (weight 0)', () => {
    const r = computeRecords([log(1, [[0, 8], [0, 12], [0, 10]], 'pullup')]).pullup;
    expect(r.lastWeight).toBe(0);
    expect(r.lastReps).toBe(12);
    expect(r.bestSetVolume).toBe(12);
  });

  it('scores sets by volume, or by reps when there is no weight', () => {
    expect(setScore({ weight: 100, reps: 10 })).toBe(1000);
    expect(setScore({ weight: 0, reps: 10 })).toBe(10);
  });
});
