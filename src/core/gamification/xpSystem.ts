
import { Habit } from '../../types';

// XP base por dificultad
const XP_BY_DIFFICULTY: Record<number, number> = {
  1: 5,   // Easy
  2: 10,  // Medium
  3: 20,  // Hard
  4: 40,  // Epic
};

const MAX_STREAK_BONUS = 15;
export const DAILY_MASTERY_BONUS = 25;

/**
 * Calcula el XP base para un hábito según su dificultad.
 * @param difficulty - La dificultad del hábito (1-4).
 * @returns XP base.
 */
export const calculateBaseXp = (difficulty: number): number => {
  return XP_BY_DIFFICULTY[difficulty] || XP_BY_DIFFICULTY[1];
};

/**
 * Calcula el XP de bonus por racha.
 * @param streak - La racha actual del hábito.
 * @returns XP de bonus, con un máximo.
 */
export const calculateStreakBonus = (streak: number): number => {
  return Math.min(streak, MAX_STREAK_BONUS);
};

/**
 * Calcula el XP total ganado por completar un hábito.
 * @param habit - El hábito que se ha completado.
 * @returns El XP total (base + bonus por racha).
 */
export const calculateXpForHabitCompletion = (habit: Habit): number => {
  const base = calculateBaseXp(habit.difficulty);
  const streakBonus = calculateStreakBonus(habit.streakCount || 0);
  return base + streakBonus;
};

// Test para este módulo (colocado aquí por conveniencia)
/*
describe('xpSystem', () => {
  it('calculates base XP correctly', () => {
    expect(calculateBaseXp(1)).toBe(5);
    expect(calculateBaseXp(4)).toBe(40);
  });

  it('calculates streak bonus correctly', () => {
    expect(calculateStreakBonus(5)).toBe(5);
    expect(calculateStreakBonus(20)).toBe(15);
  });

  it('calculates total XP for a habit', () => {
    const habit: Partial<Habit> = { difficulty: 2, streakCount: 10 };
    expect(calculateXpForHabitCompletion(habit as Habit)).toBe(20); // 10 (base) + 10 (streak)
  });
});
*/
