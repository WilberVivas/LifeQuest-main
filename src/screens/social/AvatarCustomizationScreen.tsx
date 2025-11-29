
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';

// Placeholder para el componente que renderiza el avatar
const AvatarDisplay = ({ config }) => (
    <View style={styles.avatarDisplay}>
        <Text>Base: {config.currentAvatar}</Text>
        {Object.entries(config.equippedParts).map(([part, itemId]) => (
            <Text key={part}>{part}: {itemId}</Text>
        ))}
    </View>
);

export const AvatarCustomizationScreen: React.FC = () => {
  const dispatch = useDispatch();
  const avatarConfig = useSelector((state: RootState) => state.avatar);
  const inventory = useSelector((state: RootState) => state.inventory.items);
  const allShopItems = useSelector((state: RootState) => state.shop.items);
  
  // Lógica para seleccionar y guardar cambios

  return (
    <View style={styles.container}>
        <AvatarDisplay config={avatarConfig} />
        <View>
            {/* Aquí irían los selectores para cada parte del cuerpo, 
                poblados con los items del inventario. */}
        </View>
        <Button title="Guardar Cambios" onPress={() => { /* dispatch(saveAvatarConfig(newConfig)) */ }} />
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    avatarDisplay: { height: 300, justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginBottom: 20 },
});
