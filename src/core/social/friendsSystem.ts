
import { UserProfile, Friendship } from '../../types';

export const MAX_FRIENDS = 100;

/**
 * Valida si se puede crear una nueva amistad.
 * @param user1Id - ID del primer usuario.
 * @param user2Id - ID del segundo usuario.
 * @param existingFriendships - Array de amistades existentes para el iniciador.
 * @returns Objeto con resultado de la validación.
 */
export const validateNewFriendship = (
  user1Id: string,
  user2Id: string,
  existingFriendships: Friendship[],
): { isValid: boolean; message: string } => {
  if (user1Id === user2Id) {
    return { isValid: false, message: 'No puedes ser amigo de ti mismo.' };
  }

  const friendCount = existingFriendships.filter(f => f.status === 'accepted').length;
  if (friendCount >= MAX_FRIENDS) {
    return { isValid: false, message: 'Has alcanzado el límite de amigos.' };
  }

  const alreadyExists = existingFriendships.some(
    f => (f.user1 === user1Id && f.user2 === user2Id) || (f.user1 === user2Id && f.user2 === user1Id)
  );

  if (alreadyExists) {
    return { isValid: false, message: 'Ya existe una solicitud de amistad o ya son amigos.' };
  }

  return { isValid: true, message: 'Validación exitosa.' };
};

/**
 * Genera un ID único para un documento de amistad basado en los IDs de los usuarios.
 * Ordena los IDs alfabéticamente para asegurar consistencia.
 * @param userId1 - ID del primer usuario.
 * @param userId2 - ID del segundo usuario.
 * @returns El ID único de la amistad (ej. 'uid1_uid2').
 */
export const generateFriendshipId = (userId1: string, userId2: string): string => {
  return [userId1, userId2].sort().join('_');
};

// --- Tests ---
/*
describe('friendsSystem', () => {
  it('validates a new friendship correctly', () => {
    const result = validateNewFriendship('user1', 'user2', []);
    expect(result.isValid).toBe(true);
  });

  it('prevents adding self', () => {
    const result = validateNewFriendship('user1', 'user1', []);
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('ti mismo');
  });

  it('prevents exceeding friend limit', () => {
    const friends = Array(MAX_FRIENDS).fill({ status: 'accepted' });
    const result = validateNewFriendship('user1', 'user2', friends);
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('límite');
  });

  it('prevents duplicate requests', () => {
    const existing: Friendship[] = [{ user1: 'user1', user2: 'user2', status: 'pending' }];
    const result = validateNewFriendship('user1', 'user2', existing);
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('ya existe');
  });

  it('generates a consistent friendship ID', () => {
      const id1 = generateFriendshipId('userA', 'userB');
      const id2 = generateFriendshipId('userB', 'userA');
      expect(id1).toBe('userA_userB');
      expect(id1).toEqual(id2);
  });
});
*/
