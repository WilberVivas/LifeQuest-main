import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '@store/index';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>🎮 LifeQuest RPG</Text>
          <Text style={styles.subtitle}>App Running Successfully! ✅</Text>
          <Text style={styles.info}>Estructura corregida</Text>
          <Text style={styles.info}>Redux inicializado</Text>
          <Text style={styles.info}>Listo para desarrollo</Text>
        </View>
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    color: '#ffffff',
    marginBottom: 30,
  },
  info: {
    fontSize: 16,
    color: '#a0a0a0',
    marginVertical: 5,
  },
});