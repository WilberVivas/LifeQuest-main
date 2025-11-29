
import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { purchaseItem } from '../store/economy/economyThunks';
import { ShopItem } from '../types';

// --- Componentes de UI (placeholders) ---
const CurrencyDisplay = ({ gold, tt }) => (
    <View style={styles.currencyContainer}>
        <Text>Oro: {gold}</Text>
        <Text>TT: {tt}</Text>
    </View>
);
const ItemCard = ({ item, onBuy, owned }) => (
    <View style={styles.itemCard}>
        <Text>{item.name}</Text>
        <Text>{item.description}</Text>
        <Text>Precio: {item.price.gold || 'N/A'} Oro, {item.price.timeTokens || 'N/A'} TT</Text>
        <Button title={owned ? 'Comprado' : 'Comprar'} onPress={() => onBuy(item.id)} disabled={owned} />
    </View>
);

// --- Pantalla Principal ---
export const ShopScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { items: allItems } = useSelector((state: RootState) => state.shop);
  const { gold, timeTokens } = useSelector((state: RootState) => state.economy);
  const inventory = useSelector((state: RootState) => state.inventory.items.map(i => i.itemId));
  const userId = useSelector((state: RootState) => state.auth.userId); // Asumimos que tienes el userId en auth slice
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('avatar');

  const handlePurchase = async (itemId: string) => {
    setLoading(true);
    setError(null);
    try {
      await dispatch(purchaseItem({ userId, itemId })).unwrap();
      // Aquí podrías mostrar un modal de "Compra exitosa"
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = allItems.filter(item => item.category === selectedCategory);

  return (
    <View style={styles.container}>
      <CurrencyDisplay gold={gold} tt={timeTokens} />
      {/* Aquí irían los tabs para las categorías */}
      {error && <Text style={styles.errorText}>{error}</Text>}
      {loading && <ActivityIndicator />}
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
            <ItemCard item={item} onBuy={handlePurchase} owned={inventory.includes(item.id)} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    currencyContainer: { padding: 10, alignItems: 'center', borderBottomWidth: 1 },
    itemCard: { padding: 15, marginVertical: 5, borderWidth: 1, borderRadius: 5 },
    errorText: { color: 'red', textAlign: 'center', margin: 10 }
});
