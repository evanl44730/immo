import { expect, test, describe } from 'vitest';
import { calculateScore } from '../scoring';

describe('calculateScore', () => {
  test('returns 5000 for an exact match', () => {
    expect(calculateScore(250000, 250000)).toBe(5000);
  });

  test('returns 0 for >= 100% error', () => {
    // 100% error means the estimate is 0 or 2x the price
    expect(calculateScore(500000, 250000)).toBe(0);
    expect(calculateScore(0, 250000)).toBe(0);
    expect(calculateScore(600000, 250000)).toBe(0);
  });

  test('calculates correct partial score', () => {
    // 10% error -> 25000 off. estimate = 225000 or 275000
    // score should be 5000 * (1 - 0.1) = 4500
    expect(calculateScore(225000, 250000)).toBe(4500);
    expect(calculateScore(275000, 250000)).toBe(4500);

    // 50% error -> score should be 2500
    expect(calculateScore(125000, 250000)).toBe(2500);
  });

  test('handles negative estimations gracefully', () => {
    expect(calculateScore(-1000, 250000)).toBe(0);
  });
});
