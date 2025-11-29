
import { InventoryItem } from '../../types';

/**
 * Añade un ítem al inventario local.
 * @param inventory - El inventario actual.
 * @param itemId - El ID del ítem a añadir.
 * @returns El nuevo estado del inventario.
 */
export const addItemToInventory = (inventory: InventoryItem[], itemId: string): InventoryItem[] => {
  const existingItem = inventory.find(i => i.itemId === itemId);
  if (existingItem && !existingItem.uses) { // Item no consumible ya existe
      return inventory;
  }

  // Lógica para consumibles: incrementar usos o añadir nuevo.
  // Por ahora, solo añadimos ítems desbloqueables.

  return [...inventory, { itemId, acquiredAt: new Date().toISOString(), equipped: false }];
};

/**
 * Equipa un ítem en el inventario, desequipando otros del mismo tipo si es necesario.
 * @param inventory - El inventario actual.
 * @param itemIdToEquip - El ID del ítem a equipar.
 * @param itemCategory - La categoría del ítem (para desequipar otros).
 * @returns El inventario actualizado.
 */
export const equipItem = (inventory: InventoryItem[], itemIdToEquip: string, itemCategory: string): InventoryItem[] => {
    return inventory.map(item => {
        // Asumimos que la categoría se puede inferir del ID o se pasa como argumento.
        // Por simplicidad, aquí solo equipamos/desequipamos el ítem específico.
        if (item.itemId === itemIdToEquip) {
            return { ...item, equipped: true };
        }
        // Lógica para desequipar otros de la misma categoría (ej. otro avatar)
        // if (item.category === itemCategory && item.equipped) {
        //     return { ...item, equipped: false };
        // }
        return item;
    });
};

// Test para este módulo
/*
describe('inventorySystem', () => {
    it('adds an item to inventory', () => {
        const newInventory = addItemToInventory([], 'item1');
        expect(newInventory.length).toBe(1);
        expect(newInventory[0].itemId).toBe('item1');
    });

    it('equips an item', () => {
        const inventory: InventoryItem[] = [{ itemId: 'item1', acquiredAt: ' ', equipped: false }];
        const updatedInventory = equipItem(inventory, 'item1', 'avatar');
        expect(updatedInventory[0].equipped).toBe(true);
    });
});
*/
