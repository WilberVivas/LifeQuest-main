import { Habit } from '../../types';

// --- Utility Functions (similar to date-fns) ---

const getTodayYYYYMMDD = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

const getYesterdayYYYYMMDD = () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}


// --- Streak Logic ---

/**
 * Calcula la nueva racha de un hábito después de una acción.
 * @param lastCompletionDate - La última fecha de completado en formato YYYY-MM-DD.
 * @param currentStreak - La racha actual.
 * @returns La nueva racha.
 */
export const calculateNewHabitStreak = (lastCompletionDate: string | undefined, currentStreak: number): number => {
  const today = getTodayYYYYMMDD();
  const yesterday = getYesterdayYYYYMMDD();

  if (lastCompletionDate === today) {
    return currentStreak; // Ya se completó hoy, la racha no cambia
  } 

  if (lastCompletionDate === yesterday) {
    return currentStreak + 1; // Se completó ayer, la racha aumenta
  }
  
  return 1; // No se completó ayer, la racha se reinicia a 1
};

/**
 * Determina si la racha global del usuario continúa.
 * @param lastGlobalStreakDate - La última fecha en que se mantuvo la racha global.
 * @returns true si la racha continúa, false si se rompe.
 */
export const checkGlobalStreak = (lastGlobalStreakDate: string | undefined): boolean => {
  if (!lastGlobalStreakDate) return true; // Primera vez
  const yesterday = getYesterdayYYYYMMDD();
  return lastGlobalStreakDate === yesterday;
};


// Test para este módulo
/*
describe('streakSystem', () => {
  it('continues a streak', () => {
    const yesterday = getYesterdayYYYYMMDD();
    expect(calculateNewHabitStreak(yesterday, 5)).toBe(6);
  });

  it('resets a streak', () => {
    expect(calculateNewHabitStreak('2023-01-01', 10)).toBe(1);
  });

  it('does not change streak if already completed today', () => {
    const today = getTodayYYYYMMDD();
    expect(calculateNewHabitStreak(today, 3)).toBe(3);
  });
});
*/
