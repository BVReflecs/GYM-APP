import { describe, expect, it } from '@jest/globals';
import { formatDuration, startOfWeek, weeklyStreak } from '../dates';

const day = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();

describe('startOfWeek', () => {
  it('returns Monday 00:00', () => {
    const d = new Date(startOfWeek(day(2026, 12, 5))); // Saturday
    expect(d.getDay()).toBe(1);
    expect(d.getDate()).toBe(30); // Mon Nov 30
    expect(d.getHours()).toBe(0);
  });
});

describe('weeklyStreak', () => {
  const now = day(2026, 12, 5);
  it('is 0 without workouts', () => expect(weeklyStreak([], now)).toBe(0));
  it('counts consecutive weeks including the current one', () => {
    expect(weeklyStreak([day(2026, 12, 1), day(2026, 11, 25), day(2026, 11, 17)], now)).toBe(3);
  });
  it("doesn't reset mid-week if this week has no workout yet", () => {
    expect(weeklyStreak([day(2026, 11, 25), day(2026, 11, 17)], now)).toBe(2);
  });
  it('stops at a gap', () => {
    expect(weeklyStreak([day(2026, 12, 1), day(2026, 11, 10)], now)).toBe(1);
  });
  it('works across a daylight-saving change (US, Nov 1 2026)', () => {
    expect(weeklyStreak([day(2026, 11, 3), day(2026, 10, 27), day(2026, 10, 20)], day(2026, 11, 4))).toBe(3);
  });
});

describe('formatDuration', () => {
  it('formats minutes and hours', () => {
    expect(formatDuration(65)).toBe('1:05');
    expect(formatDuration(3921)).toBe('1:05:21');
    expect(formatDuration(-5)).toBe('0:00');
  });
});
