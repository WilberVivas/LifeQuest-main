
import { LeaderboardEntry, UserProfile } from '../../types';

/**
 * Formatea la vista de un leaderboard para el usuario actual.
 * Muestra el Top 3, y luego una vista centrada en el usuario si está fuera del Top 10.
 * @param leaderboard - La lista completa de entradas del leaderboard (ej. Top 100).
 * @param userId - El ID del usuario actual.
 * @returns Una lista formateada de entradas para mostrar en la UI.
 */
export const formatLeaderboardView = (
  leaderboard: LeaderboardEntry[],
  userId: string
): LeaderboardEntry[] => {
  const userRank = leaderboard.findIndex(entry => entry.userId === userId);

  if (userRank === -1 || userRank < 10) {
    // Si el usuario no está en el leaderboard o está en el Top 10, mostrar el Top 10.
    return leaderboard.slice(0, 10);
  }

  // El usuario está fuera del Top 10. Mostrar Top 3, ..., y su posición.
  const top3 = leaderboard.slice(0, 3);
  const userAndNeighbors = leaderboard.slice(Math.max(0, userRank - 2), userRank + 3);

  // Añadir un separador para indicar que hay un salto.
  const separator: LeaderboardEntry = { userId: 'separator', rank: -1, displayName: '...' };

  return [...top3, separator, ...userAndNeighbors];
};

// --- Tests ---
/*
describe('leaderboardSystem', () => {
    const generateLeaderboard = (count: number): LeaderboardEntry[] => 
        Array.from({ length: count }, (_, i) => ({
            userId: `user${i + 1}`,
            rank: i + 1,
            displayName: `User ${i + 1}`,
            totalXP: 10000 - (i * 100)
        }));

    const fullLeaderboard = generateLeaderboard(100);

    it('shows Top 10 if user is in it', () => {
        const view = formatLeaderboardView(fullLeaderboard, 'user5');
        expect(view.length).toBe(10);
        expect(view[0].userId).toBe('user1');
        expect(view[9].userId).toBe('user10');
    });

    it('shows focused view if user is outside Top 10', () => {
        const view = formatLeaderboardView(fullLeaderboard, 'user50');
        // Top 3 + separador + 5 vecinos (user48 a user52)
        expect(view.length).toBe(3 + 1 + 5);
        expect(view[0].userId).toBe('user1');
        expect(view[3].userId).toBe('separator');
        expect(view.find(u => u.userId === 'user50')).toBeDefined();
        expect(view.find(u => u.userId === 'user48')).toBeDefined();
        expect(view.find(u => u.userId === 'user52')).toBeDefined();
    });

    it('handles user not in leaderboard', () => {
        const view = formatLeaderboardView(fullLeaderboard, 'user200');
        expect(view.length).toBe(10);
    });
});
*/
