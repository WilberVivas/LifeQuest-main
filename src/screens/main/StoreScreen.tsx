import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { selectUser } from '../../redux/slices/userSlice';
import { selectBalance, makeTransaction } from '../../redux/slices/economySlice';
import { storeItemsData } from '../../data/storeItems';
import { UI_CONFIG } from '../../config/constants';
import { StoreItem, TransactionType } from '../../types';

const StoreScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const balance = useSelector(selectBalance);

  const handlePurchase = (item: StoreItem) => {
    if (!user || !balance) return;

    const currencyBalance = item.price.currency === 'gold' ? balance.gold : balance.timeTokens;
    if (currencyBalance < item.price.amount) {
        Alert.alert("Insufficient Funds", `You don't have enough ${item.price.currency} to buy this.`);
        return;
    }

    Alert.alert('Confirm Purchase', `Buy ${item.name} for ${item.price.amount} ${item.price.currency}?`,
    [
        { text: 'Cancel' },
        { text: 'Buy', onPress: () => {
            dispatch(makeTransaction({ 
                userId: user.uid, 
                transaction: { 
                    amount: -item.price.amount, 
                    currency: item.price.currency, 
                    description: `Purchased ${item.name}`,
                    type: 'purchase' as TransactionType,
                }
            }));
            // You might also want to add the item to a user's inventory slice
            Alert.alert('Success!', `${item.name} purchased!`);
        }}  
    ]);
  };

  const renderItem = ({ item }: { item: StoreItem }) => (
    <View style={styles.itemCard}>
        <View style={styles.itemIcon}></View>
        <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton} onPress={() => handlePurchase(item)}>
            <Text style={styles.buyButtonText}>{`${item.price.amount} ${item.price.currency.toUpperCase()}`}</Text>
        </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>Store</Text>
            <View style={styles.balanceContainer}>
                <Text style={styles.balanceText}>Gold: {balance?.gold ?? 0}</Text>
                <Text style={styles.balanceText}>TT: {balance?.timeTokens ?? 0}</Text>
            </View>
        </View>
        <FlatList 
            data={storeItemsData}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
        />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: UI_CONFIG.COLORS.BACKGROUND },
    header: { padding: UI_CONFIG.SPACING.LG, backgroundColor: UI_CONFIG.COLORS.SURFACE, borderBottomWidth: 1, borderBottomColor: UI_CONFIG.COLORS.BORDER },
    title: { fontSize: 24, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    balanceContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: UI_CONFIG.SPACING.MD },
    balanceText: { fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.SEMIBOLD },
    listContent: { padding: UI_CONFIG.SPACING.MD },
    itemCard: { flexDirection: 'row', backgroundColor: UI_CONFIG.COLORS.SURFACE, padding: UI_CONFIG.SPACING.MD, borderRadius: 10, marginBottom: UI_CONFIG.SPACING.MD, alignItems: 'center' },
    itemIcon: { width: 50, height: 50, borderRadius: 10, backgroundColor: UI_CONFIG.COLORS.PRIMARY_LIGHT, marginRight: UI_CONFIG.SPACING.MD },
    itemDetails: { flex: 1 },
    itemName: { fontSize: 18, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    itemDescription: { color: UI_CONFIG.COLORS.TEXT_SECONDARY },
    buyButton: { backgroundColor: UI_CONFIG.COLORS.SUCCESS, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
    buyButtonText: { color: '#FFF', fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
});

export default StoreScreen;
