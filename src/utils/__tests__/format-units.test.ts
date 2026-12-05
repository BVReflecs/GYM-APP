import { describe, expect, it } from '@jest/globals';
import { formatSet, formatTarget, formatVolume, parseDecimal } from '../format';
import { convertLogs, convertWeight } from '../units';
import { WorkoutLog } from '../../types';

describe('parseDecimal', () => {
  it('accepts dot and comma', () => {
    expect(parseDecimal('22.5')).toBe(22.5);
    expect(parseDecimal('22,5')).toBe(22.5);
    expect(parseDecimal('22.')).toBe(22);
  });
  it('returns 0 for empty or invalid text', () => {
    expect(parseDecimal('')).toBe(0);
    expect(parseDecimal('abc')).toBe(0);
    expect(parseDecimal('-3')).toBe(0);
  });
});

describe('formatting', () => {
  it('shows weight only for weighted sets', () => {
    expect(formatSet(135, 12, 'lb')).toBe('135 lb × 12');
    expect(formatSet(0, 12, 'lb')).toBe('12 reps');
    expect(formatTarget(135, 12)).toBe('135 × 13');
    expect(formatTarget(0, 12)).toBe('13 reps');
  });
  it('abbreviates volume', () => {
    expect(formatVolume(950)).toBe('950');
    expect(formatVolume(12345)).toBe('12.3k');
  });
});

describe('unit conversion', () => {
  it('converts and rounds to 0.5', () => {
    expect(convertWeight(100, 'kg', 'lb')).toBe(220.5);
    expect(convertWeight(135, 'lb', 'kg')).toBe(61);
    expect(convertWeight(0, 'lb', 'kg')).toBe(0);
    expect(convertWeight(50, 'kg', 'kg')).toBe(50);
  });
  it('recomputes log volume after converting', () => {
    const logs: WorkoutLog[] = [
      {
        id: 'w',
        routineId: 'r',
        routineName: 'R',
        date: 1,
        totalVolume: 1000,
        exercises: [{ exerciseId: 'bench', sets: [{ weight: 100, reps: 10, done: true }] }],
      },
    ];
    const [out] = convertLogs(logs, 'lb', 'kg');
    expect(out.exercises[0].sets[0].weight).toBe(45.5);
    expect(out.totalVolume).toBe(455);
  });
});
