
import { Guild, GuildMember } from '../../types';

export const GUILD_CREATION_COST = { gold: 500, timeTokens: 5 };
export const MAX_GUILD_NAME_LENGTH = 30;
export const MIN_GUILD_NAME_LENGTH = 3;

/**
 * Valida el nombre de un nuevo gremio.
 * @param name - El nombre a validar.
 * @returns Objeto con resultado de la validación.
 */
export const validateGuildName = (name: string): { isValid: boolean; message: string } => {
    const trimmedName = name.trim();
    if (trimmedName.length < MIN_GUILD_NAME_LENGTH || trimmedName.length > MAX_GUILD_NAME_LENGTH) {
        return { isValid: false, message: `El nombre debe tener entre ${MIN_GUILD_NAME_LENGTH} y ${MAX_GUILD_NAME_LENGTH} caracteres.` };
    }
    if (!/^[a-zA-Z0-9 ]+$/.test(trimmedName)) {
        return { isValid: false, message: 'El nombre solo puede contener letras, números y espacios.' };
    }
    return { isValid: true, message: 'Nombre válido.' };
}

/**
 * Calcula el límite de miembros basado en el nivel del gremio.
 * @param guildLevel - El nivel actual del gremio.
 * @returns El número máximo de miembros.
 */
export const getMaxMembersForGuildLevel = (guildLevel: number): number => {
  if (guildLevel <= 5) return 25;
  if (guildLevel <= 10) return 50;
  if (guildLevel <= 20) return 100;
  return 200;
};

/**
 * Comprueba si un usuario tiene permisos de administrador en un gremio.
 * @param member - El miembro del gremio a comprobar.
 * @returns True si el usuario es owner o admin.
 */
export const isGuildAdmin = (member: GuildMember): boolean => {
  return member.role === 'owner' || member.role === 'admin';
};


// --- Tests ---
/*
describe('guildSystem', () => {
    it('calculates member limits correctly', () => {
        expect(getMaxMembersForGuildLevel(1)).toBe(25);
        expect(getMaxMembersForGuildLevel(6)).toBe(50);
        expect(getMaxMembersForGuildLevel(11)).toBe(100);
        expect(getMaxMembersForGuildLevel(21)).toBe(200);
    });

    it('identifies guild admins', () => {
        const owner: GuildMember = { role: 'owner' };
        const admin: GuildMember = { role: 'admin' };
        const member: GuildMember = { role: 'member' };
        expect(isGuildAdmin(owner)).toBe(true);
        expect(isGuildAdmin(admin)).toBe(true);
        expect(isGuildAdmin(member)).toBe(false);
    });

    it('validates guild names', () => {
        expect(validateGuildName('Valido').isValid).toBe(true);
        expect(validateGuildName(' Inválido ').isValid).toBe(false); // Tiene espacios al inicio/final aunque se trimeará
        expect(validateGuildName('a').isValid).toBe(false);
        expect(validateGuildName('Nombre demasiado largo que excede los treinta caracteres').isValid).toBe(false);
    });
});
*/
