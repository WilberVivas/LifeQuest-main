
import { Challenge, ChallengeScore, UserProfile } from '../../types';

export const MAX_ACTIVE_CHALLENGES = 3;
export const MAX_CHALLENGE_DURATION_DAYS = 14;

/**
 * Determina el ganador de un reto.
 * @param challenge - El objeto del reto.
 * @param scores - Array de puntajes de los participantes.
 * @returns El ID del usuario ganador, o 'tie' si hay empate, o null si el reto no ha terminado.
 */
export const getChallengeWinner = (
  challenge: Challenge,
  scores: ChallengeScore[]
): { winnerId: string | null; isTie: boolean } => {
  if (challenge.status !== 'completed') {
    return { winnerId: null, isTie: false };
  }

  if (scores.length < 2) {
      // No se puede determinar un ganador si no todos participaron.
      return { winnerId: null, isTie: false }; 
  }

  const sortedScores = [...scores].sort((a, b) => b.score - a.score);

  if (sortedScores[0].score === sortedScores[1].score) {
    return { winnerId: null, isTie: true }; // Empate
  }

  return { winnerId: sortedScores[0].userId, isTie: false };
};


// --- Tests ---
/*
describe('challengeSystem', () => {
  const completedChallenge: Challenge = { id: 'c1', status: 'completed', participants: ['user1', 'user2'] };

  it('determines a clear winner', () => {
    const scores: ChallengeScore[] = [
      { userId: 'user1', score: 100 },
      { userId: 'user2', score: 50 },
    ];
    const result = getChallengeWinner(completedChallenge, scores);
    expect(result.winnerId).toBe('user1');
    expect(result.isTie).toBe(false);
  });

  it('handles a tie', () => {
    const scores: ChallengeScore[] = [
      { userId: 'user1', score: 100 },
      { userId: 'user2', score: 100 },
    ];
    const result = getChallengeWinner(completedChallenge, scores);
    expect(result.winnerId).toBe(null);
    expect(result.isTie).toBe(true);
  });

  it('returns null for an active challenge', () => {
    const activeChallenge: Challenge = { ...completedChallenge, status: 'active' };
    const scores: ChallengeScore[] = [{ userId: 'user1', score: 100 }];
    const result = getChallengeWinner(activeChallenge, scores);
    expect(result.winnerId).toBe(null);
    expect(result.isTie).toBe(false);
  });
});
*/
