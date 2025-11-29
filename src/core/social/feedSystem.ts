
import { Activity, UserProfile } from '../../types';

/**
 * Crea un objeto de actividad para ser publicado en el feed.
 * @param userId - El ID del usuario que realizó la acción.
 * @param type - El tipo de actividad.
 * @param data - Datos adicionales específicos de la actividad.
 * @param privacy - La configuración de privacidad del perfil del usuario.
 * @returns Un objeto de actividad listo para ser guardado.
 */
export const createActivity = (
  userId: string,
  type: Activity['type'],
  data: any,
  privacy: UserProfile['privacySettings']
): Activity | null => {

    let visibility: Activity['visibility'] = 'public';

    // La visibilidad de la actividad depende del tipo y de la configuración de privacidad del usuario.
    switch(type) {
        case 'level_up':
        case 'achievement_unlocked':
        case 'item_purchase':
            visibility = privacy?.showStats === 'private' ? 'private' : (privacy?.showStats || 'public');
            break;
        case 'guild_join':
            visibility = privacy?.showGuild === 'private' ? 'private' : (privacy?.showGuild || 'public');
            break;
        case 'challenge_won':
            visibility = 'friends'; // Los retos son entre amigos
            break;
        case 'habit_milestone':
             visibility = privacy?.showHabits === 'private' ? 'private' : (privacy?.showHabits || 'public');
            break;
    }

    if (visibility === 'private') {
        return null; // No crear actividad si la privacidad es totalmente privada para esa categoría.
    }

    return {
        id: ``, // El ID será generado por Firestore
        userId,
        type,
        data,
        createdAt: new Date().toISOString(),
        visibility,
        likes: [],
    };
};

// --- Tests ---
/*
describe('feedSystem', () => {
    const publicPrivacy: UserProfile['privacySettings'] = { showStats: 'public', showGuild: 'public', showHabits: 'public' };
    const friendsPrivacy: UserProfile['privacySettings'] = { showStats: 'friends' };
    const privatePrivacy: UserProfile['privacySettings'] = { showStats: 'private' };

    it('creates a public level up activity', () => {
        const activity = createActivity('user1', 'level_up', { level: 10 }, publicPrivacy);
        expect(activity?.visibility).toBe('public');
    });

    it('creates a friends-only level up activity', () => {
        const activity = createActivity('user1', 'level_up', { level: 10 }, friendsPrivacy);
        expect(activity?.visibility).toBe('friends');
    });

    it('does not create a private level up activity', () => {
        const activity = createActivity('user1', 'level_up', { level: 10 }, privatePrivacy);
        expect(activity).toBeNull();
    });

    it('always creates challenge results as friends-only', () => {
        const activity = createActivity('user1', 'challenge_won', {}, publicPrivacy);
        expect(activity?.visibility).toBe('friends');
    });
});
*/
