
import { AvatarConfiguration, ShopItem } from '../../types';

/**
 * Actualiza la configuración del avatar con una nueva parte equipada.
 * @param currentConfig - La configuración actual del avatar.
 * @param partItem - El ítem de la parte a equipar.
 * @returns La nueva configuración del avatar.
 */
export const equipAvatarPart = (
  currentConfig: AvatarConfiguration,
  partItem: ShopItem
): AvatarConfiguration => {
  const newConfig = { ...currentConfig };

  // Asumimos que la categoría de la parte se puede mapear a una ranura del avatar
  // ej. partItem.id podría ser 'part_head_...' o 'part_accessory1_...'
  const partType = partItem.id.split('_')[1]; // 'head', 'accessory1', etc.

  if (partType === 'head' || partType === 'accessory1' || partType === 'accessory2' || partType === 'effect') {
      (newConfig.equippedParts as any)[partType] = partItem.id;
  }
  
  if (partItem.category === 'avatar') {
      newConfig.currentAvatar = partItem.id;
  }

  return newConfig;
};


// Test para este módulo
/*
describe('avatarSystem', () => {
  it('equips a new head part', () => {
    const initialConfig: AvatarConfiguration = { currentAvatar: 'base', equippedParts: {} };
    const helmet: ShopItem = { id: 'part_head_helmet', category: 'part' };
    const newConfig = equipAvatarPart(initialConfig, helmet);
    expect(newConfig.equippedParts.head).toBe('part_head_helmet');
  });

  it('changes the base avatar', () => {
    const initialConfig: AvatarConfiguration = { currentAvatar: 'base', equippedParts: {} };
    const newAvatar: ShopItem = { id: 'avatar_mage', category: 'avatar' };
    const newConfig = equipAvatarPart(initialConfig, newAvatar);
    expect(newConfig.currentAvatar).toBe('avatar_mage');
  });
});
*/
