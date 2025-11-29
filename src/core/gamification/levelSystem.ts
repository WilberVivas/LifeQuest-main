/**
 * Calcula el XP total necesario para alcanzar un nivel específico.
 * @param level - El nivel objetivo.
 * @returns El XP total requerido.
 */
export const getXpForLevel = (level: number): number => {
  if (level <= 1) return 50;
  return Math.floor(50 * Math.pow(level, 1.5));
};

/**
 * Calcula el nivel actual de un usuario basado en su XP total.
 * @param totalXp - El XP total del usuario.
 * @returns El nivel actual.
 */
export const getLevelFromXp = (totalXp: number): number => {
  let level = 1;
  while (totalXp >= getXpForLevel(level)) {
    totalXp -= getXpForLevel(level);
    level++;
  }
  return level;
};

/**
 * Estructura que representa la información de nivel de un usuario.
 */
export interface LevelProgress {
  level: number;
  currentLevelXp: number; // XP acumulado desde el inicio del nivel actual
  xpForNextLevel: number; // XP necesario para el siguiente nivel
  progressPercentage: number; // Porcentaje de progreso hacia el siguiente nivel
}

/**
 * Calcula el progreso de nivel detallado de un usuario.
 * @param totalXp - El XP total del usuario.
 * @returns Un objeto LevelProgress.
 */
export const calculateLevelProgress = (totalXp: number): LevelProgress => {
  const level = getLevelFromXp(totalXp);
  
  let xpAtCurrentLevelStart = 0;
  for(let i = 1; i < level; i++) {
      xpAtCurrentLevelStart += getXpForLevel(i);
  }

  const currentLevelXp = totalXp - xpAtCurrentLevelStart;
  const xpForNextLevel = getXpForLevel(level);
  const progressPercentage = Math.floor((currentLevelXp / xpForNextLevel) * 100);

  return {
    level,
    currentLevelXp,
    xpForNextLevel,
    progressPercentage,
  };
};


// Test para este módulo
/*
describe('levelSystem', () => {
  it('calculates XP for a given level', () => {
    expect(getXpForLevel(1)).toBe(50);
    expect(getXpForLevel(2)).toBe(141);
    expect(getXpForLevel(10)).toBe(1581);
  });

  it('calculates level from XP', () => {
    expect(getLevelFromXp(49)).toBe(1);
    expect(getLevelFromXp(50)).toBe(2);
    expect(getLevelFromXp(190)).toBe(2);
    expect(getLevelFromXp(191)).toBe(3);
  });

  it('calculates level progress correctly', () => {
    const progress = calculateLevelProgress(100);
    expect(progress.level).toBe(2);
    expect(progress.currentLevelXp).toBe(50);
    expect(progress.xpForNextLevel).toBe(141);
    expect(progress.progressPercentage).toBe(35);
  });
});
*/
