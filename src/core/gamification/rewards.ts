import { firestore } from 'firebase/app';

export interface LevelUpReward {
  type: 'level_up';
  level: number;
  coins: number;
  createdAt: firestore.FieldValue;
}

export const LEVEL_UP_COIN_REWARD = 100;

/**
 * Genera una recompensa de subida de nivel.
 * @param newLevel - El nuevo nivel alcanzado.
 * @returns Un objeto de recompensa.
 */
export const createLevelUpReward = (newLevel: number): LevelUpReward => {
  return {
    type: 'level_up',
    level: newLevel,
    coins: LEVEL_UP_COIN_REWARD,
    createdAt: firestore.FieldValue.serverTimestamp(),
  };
};


// Test para este módulo
/*
describe('rewardsSystem', () => {
  it('creates a level up reward correctly', () => {
    const reward = createLevelUpReward(5);
    expect(reward.level).toBe(5);
    expect(reward.coins).toBe(100);
    expect(reward.type).toBe('level_up');
  });
});
*/
