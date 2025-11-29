
import 'react-native-reanimated';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { Slot } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <Provider store={store}>
        <SafeAreaProvider>
            <Slot />
        </SafeAreaProvider>
    </Provider>
  );
}
