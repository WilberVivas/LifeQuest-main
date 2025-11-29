
import { UserProfile, Friendship } from '../../types'; // Asumiendo que estos tipos existen

/**
 * Comprueba si un usuario (viewer) puede ver el perfil de otro (target).
 * @param viewerId - El ID del usuario que intenta ver.
 * @param targetProfile - El perfil completo del usuario a ser visto.
 * @param friendship - La relación de amistad entre ambos, si existe.
 * @returns boolean - True si puede ver el perfil.
 */
export const canViewProfile = (
  targetProfile: UserProfile,
  viewerId?: string,
  friendship?: Friendship
): boolean => {
  const privacy = targetProfile.privacySettings?.showProfile || 'public';

  if (privacy === 'public') {
    return true;
  }
  if (viewerId === targetProfile.id) { // Un usuario siempre puede ver su propio perfil
      return true;
  }
  if (privacy === 'private') {
    return false;
  }
  if (privacy === 'friends') {
    return !!friendship && friendship.status === 'accepted';
  }
  return false;
};

/**
 * Comprueba si un usuario (sender) puede enviar una solicitud de amistad a otro (target).
 * @param senderId - El ID del usuario que envía la solicitud.
 * @param targetProfile - El perfil del usuario que la recibirá.
 * @returns boolean - True si puede enviar la solicitud.
 */
export const canSendFriendRequest = (
  senderId: string,
  targetProfile: UserProfile
): boolean => {
  if (senderId === targetProfile.id) return false;
  return targetProfile.privacySettings?.allowFriendRequests ?? true;
};

/**
 * Comprueba si un usuario (sender) puede enviar un reto a otro (target).
 * @param senderId - El ID del usuario que envía el reto.
 * @param targetProfile - El perfil del usuario que lo recibirá.
 * @returns boolean - True si puede enviar el reto.
 */
export const canSendChallenge = (
  senderId: string,
  targetProfile: UserProfile
): boolean => {
    if (senderId === targetProfile.id) return false;
    return targetProfile.privacySettings?.allowChallenges ?? true;
};

// --- Tests ---
/*
describe('privacySystem', () => {
  const publicProfile: UserProfile = { id: 'user2', privacySettings: { showProfile: 'public' } };
  const friendsOnlyProfile: UserProfile = { id: 'user2', privacySettings: { showProfile: 'friends' } };
  const privateProfile: UserProfile = { id: 'user2', privacySettings: { showProfile: 'private' } };

  it('handles public profiles', () => {
    expect(canViewProfile(publicProfile, 'user1')).toBe(true);
    expect(canViewProfile(public-profile)).toBe(true); // Visitante anónimo
  });

  it('handles friends-only profiles', () => {
    const acceptedFriendship: Friendship = { user1: 'user1', user2: 'user2', status: 'accepted' };
    const pendingFriendship: Friendship = { user1: 'user1', user2: 'user2', status: 'pending' };
    expect(canViewProfile(friendsOnlyProfile, 'user1', acceptedFriendship)).toBe(true);
    expect(canViewProfile(friendsOnlyProfile, 'user1', pendingFriendship)).toBe(false);
    expect(canViewProfile(friendsOnlyProfile, 'user3')).toBe(false);
  });

  it('handles private profiles', () => {
    expect(canViewProfile(privateProfile, 'user1')).toBe(false);
    expect(canViewProfile(privateProfile, 'user2')).toBe(true); // Puede ver su propio perfil
  });

  it('checks friend request permissions', () => {
    const allowsRequests: UserProfile = { id: 'user2', privacySettings: { allowFriendRequests: true } };
    const deniesRequests: UserProfile = { id: 'user2', privacySettings: { allowFriendRequests: false } };
    expect(canSendFriendRequest('user1', allowsRequests)).toBe(true);
    expect(canSendFriendRequest('user1', deniesRequests)).toBe(false);
  });
});
*/
