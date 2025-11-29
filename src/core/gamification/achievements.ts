import { GamificationState } from '../../store/gamification/gamificationSlice';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    check: (gamificationState: GamificationState, allHabits: any[]) => boolean;
}

export const achievements: Record<string, Achievement> = {
    // XP Milestones
    NOVICE: { id: 'NOVICE', name: 'Novato', description: 'Llega a 100 XP', check: (state) => state.totalXp >= 100 },
    APPRENTICE: { id: 'APPRENTICE', name: 'Aprendiz', description: 'Llega a 500 XP', check: (state) => state.totalXp >= 500 },
    WARRIOR: { id: 'WARRIOR', name: 'Guerrero', description: 'Llega a 1500 XP', check: (state) => state.totalXp >= 1500 },
    MASTER: { id: 'MASTER', name: 'Maestro', description: 'Llega a 3000 XP', check: (state) => state.totalXp >= 3000 },

    // Streak Milestones
    STREAK_3: { id: 'STREAK_3', name: '¡En racha!', description: 'Alcanza una racha global de 3 días', check: (state) => state.globalStreak >= 3 },
    STREAK_7: { id: 'STREAK_7', name: 'Imparable', description: 'Alcanza una racha global de 7 días', check: (state) => state.globalStreak >= 7 },
    STREAK_30: { id: 'STREAK_30', name: 'Leyenda', description: 'Alcanza una racha global de 30 días', check: (state) => state.globalStreak >= 30 },

    // Habit Completion Milestones
    COMPLETED_10: { id: 'COMPLETED_10', name: 'Perseverante', description: 'Completa 10 hábitos en total', check: (state, habits) => habits.reduce((acc, h) => acc + h.completions.length, 0) >= 10 },
    COMPLETED_50: { id: 'COMPLETED_50', name: 'Dedicado', description: 'Completa 50 hábitos en total', check: (state, habits) => habits.reduce((acc, h) => acc + h.completions.length, 0) >= 50 },
    COMPLETED_150: { id: 'COMPLETED_150', name: 'Máquina de Hábitos', description: 'Completa 150 hábitos en total', check: (state, habits) => habits.reduce((acc, h) => acc + h.completions.length, 0) >= 150 },
};

/**
 * Comprueba si se han desbloqueado nuevos logros.
 * @param gamificationState - El estado de gamificación actual.
 * @param allHabits - Array de todos los hábitos.
 * @returns Un array de IDs de logros recién desbloqueados.
 */
export const checkNewAchievements = (gamificationState: GamificationState, allHabits: any[]): string[] => {
    const unlocked = gamificationState.achievements.unlocked;
    const newlyUnlocked: string[] = [];

    for (const achievementId in achievements) {
        if (!unlocked.includes(achievementId)) {
            const achievement = achievements[achievementId];
            if (achievement.check(gamificationState, allHabits)) {
                newlyUnlocked.push(achievementId);
            }
        }
    }

    return newlyUnlocked;
};

// Test para este módulo
/*
describe('achievementsSystem', () => {
  it('unlocks XP achievement', () => {
    const state: GamificationState = { totalXp: 105, achievements: { unlocked: [] } };
    const unlocked = checkNewAchievements(state, []);
    expect(unlocked).toContain('NOVICE');
  });

  it('does not unlock existing achievements', () => {
    const state: GamificationState = { totalXp: 110, achievements: { unlocked: ['NOVICE'] } };
    const unlocked = checkNewAchievements(state, []);
    expect(unlocked).not.toContain('NOVICE');
  });
});
*/
