
import { ShopItem, UserEconomy, UserProfile } from '../../types';

export interface PurchaseValidationResult {
  canAfford: boolean;
  levelMet: boolean;
  alreadyOwned: boolean;
  isValid: boolean;
  message: string;
}

/**
 * Valida si un usuario puede comprar un ítem específico.
 * @param item - El ítem de la tienda a comprar.
 * @param userEconomy - El estado económico del usuario.
 * @param userProfile - El perfil del usuario (para el nivel).
 * @param userInventory - El inventario del usuario (para ítems ya poseídos).
 * @returns Un objeto con los resultados de la validación.
 */
export const validatePurchase = (
  item: ShopItem,
  userEconomy: UserEconomy,
  userProfile: { level: number },
  userInventory: string[] // Array de item IDs
): PurchaseValidationResult => {
  const canAffordGold = item.price.gold ? userEconomy.gold >= item.price.gold : true;
  const canAffordTT = item.price.timeTokens ? userEconomy.timeTokens >= item.price.timeTokens : true;
  const canAfford = canAffordGold && canAffordTT;

  const levelMet = userProfile.level >= item.levelRequired;

  const alreadyOwned = item.unlockable && userInventory.includes(item.id);

  if (alreadyOwned) {
    return { isValid: false, message: 'Ya posees este ítem.', canAfford, levelMet, alreadyOwned };
  }

  if (!canAfford) {
    return { isValid: false, message: 'No tienes suficientes fondos.', canAfford, levelMet, alreadyOwned };
  }

  if (!levelMet) {
    return { isValid: false, message: `Nivel requerido: ${item.levelRequired}.`, canAfford, levelMet, alreadyOwned };
  }

  return {
    isValid: true,
    message: 'Compra válida.',
    canAfford,
    levelMet,
    alreadyOwned,
  };
};


// Test para este módulo
/*
describe('shopSystem', () => {
    const mockItem: ShopItem = { id: 'test_item', price: { gold: 100 }, levelRequired: 5, unlockable: true };
    
    it('validates a successful purchase', () => {
        const economy: UserEconomy = { gold: 200, timeTokens: 10 };
        const profile = { level: 10 };
        const inventory: string[] = [];
        const result = validatePurchase(mockItem, economy, profile, inventory);
        expect(result.isValid).toBe(true);
    });

    it('fails due to insufficient funds', () => {
        const economy: UserEconomy = { gold: 50, timeTokens: 10 };
        const profile = { level: 10 };
        const inventory: string[] = [];
        const result = validatePurchase(mockItem, economy, profile, inventory);
        expect(result.isValid).toBe(false);
        expect(result.message).toContain('fondos');
    });

    it('fails due to insufficient level', () => {
        const economy: UserEconomy = { gold: 200, timeTokens: 10 };
        const profile = { level: 3 };
        const inventory: string[] = [];
        const result = validatePurchase(mockItem, economy, profile, inventory);
        expect(result.isValid).toBe(false);
        expect(result.message).toContain('Nivel');
    });

    it('fails if item is already owned', () => {
        const economy: UserEconomy = { gold: 200, timeTokens: 10 };
        const profile = { level: 10 };
        const inventory = ['test_item'];
        const result = validatePurchase(mockItem, economy, profile, inventory);
        expect(result.isValid).toBe(false);
        expect(result.message).toContain('posees');
    });
});
*/
