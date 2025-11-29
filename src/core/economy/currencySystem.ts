
import { Habit } from '../../types';

export const DAILY_LOGIN_GOLD_REWARD = 50;

/**
 * Calcula el oro ganado al completar un hábito.
 * La fórmula es `floor(xp_ganado / 3)`.
 * @param xpGained - La cantidad de XP ganado.
 * @returns La cantidad de oro ganado.
 */
export const calculateGoldForXp = (xpGained: number): number => {
  return Math.floor(xpGained / 3);
};

/**
 * Calcula los Time Tokens (TT) ganados al completar un hábito.
 * Solo se ganan TTs con hábitos de dificultad 3 o superior.
 * @param habitDifficulty - La dificultad del hábito.
 * @returns La cantidad de Time Tokens ganados (0, 1 o 2).
 */
export const calculateTimeTokensForHabit = (habitDifficulty: number): number => {
  if (habitDifficulty === 3) { // Hard
    return 1;
  }
  if (habitDifficulty >= 4) { // Epic
    return 2;
  }
  return 0;
};

/**
 * Define las recompensas de Time Tokens por rachas.
 */
export const getTimeTokenRewardForStreak = (streak: number): number => {
    if (streak === 7) return 3;
    // Podríamos añadir más recompensas aquí para rachas más largas
    // if (streak === 30) return 10;
    return 0;
}


// Test para este módulo
/*
describe('currencySystem', () => {
  it('calculates gold from XP', () => {
    expect(calculateGoldForXp(10)).toBe(3);
    expect(calculateGoldForXp(25)).toBe(8);
    expect(calculateGoldForXp(5)).toBe(1);
  });

  it('calculates time tokens for habit difficulty', () => {
    expect(calculateTimeTokensForHabit(1)).toBe(0);
    expect(calculateTimeTokensForHabit(2)).toBe(0);
    expect(calculateTimeTokensForHabit(3)).toBe(1);
    expect(calculateTimeTokensForHabit(4)).toBe(2);
  });

  it('gives TT reward for a 7-day streak', () => {
      expect(getTimeTokenRewardForStreak(7)).toBe(3);
      expect(getTimeTokenRewardForStreak(6)).toBe(0);
  });
});
*/
