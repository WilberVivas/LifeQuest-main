
import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { equipItem } from '../store/inventory/inventoryThunks'; // Necesitaríamos un thunk para equipar

const InventoryItemCard = ({ item, isEquipped, onEquip }) => (
    <View style={styles.itemCard}>
        <Text>{item.name}</Text>
        {isEquipped && <Text>(Equipado)</Text>}
        <Button title="Equipar" onPress={onEquip} disabled={isEquipped} />
    </View>
);

export const InventoryScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { items: inventoryItems } = useSelector((state: RootState) => state.inventory);
  const allShopItems = useSelector((state: RootState) => state.shop.items);
  const { currentAvatar, equippedParts } = useSelector((state: RootState) => state.avatar);
  const userId = useSelector((state: RootState) => state.auth.userId);

  const handleEquip = (itemId: string, category: string) => {
      // dispatch(equipItem({ userId, itemId, category }));
      // Este thunk necesitaría actualizar el estado del avatar en Firestore
  };

  const populatedInventory = inventoryItems.map(invItem => {
      const shopItemDetails = allShopItems.find(shopItem => shopItem.id === invItem.itemId);
      const isEquipped = invItem.itemId === currentAvatar || Object.values(equippedParts).includes(invItem.itemId);
      return { ...invItem, ...shopItemDetails, isEquipped };
  });

  return (
    <View style={styles.container}>
      <Text>Mi Inventario</Text>
      <FlatList
        data={populatedInventory}
        keyExtractor={item => item.itemId}
        renderItem={({ item }) => (
            <InventoryItemCard item={item} isEquipped={item.isEquipped} onEquip={() => handleEquip(item.itemId, item.category!)} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    itemCard: { padding: 15, marginVertical: 5, borderWidth: 1, borderRadius: 5 },
});
