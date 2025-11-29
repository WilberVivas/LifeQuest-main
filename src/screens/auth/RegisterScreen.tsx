import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '../../store/hooks';
import { authService } from '../../services/authService';
import { setUser, setLoading, setError } from '../../store/slices/userSlice';
import { UI_CONFIG } from '../../config/constants';
import type { RegisterScreenProps } from '../../types/navigation';

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !username || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    dispatch(setLoading(true));

    try {
      const userCredential = await authService.registerUser(email, password, username);
      const appUser = authService.convertToAppUser(userCredential.user);
      dispatch(setUser(appUser));
    } catch (error: any) {
      Alert.alert('Registration Error', error.message);
      dispatch(setError(error.message));
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Join LifeQuest RPG</Text>
        <Text style={styles.subtitle}>Start your epic journey today</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="words"
            placeholderTextColor={UI_CONFIG.COLORS.TEXT_SECONDARY}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={UI_CONFIG.COLORS.TEXT_SECONDARY}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor={UI_CONFIG.COLORS.TEXT_SECONDARY}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholderTextColor={UI_CONFIG.COLORS.TEXT_SECONDARY}
          />

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handleRegister}
            disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color={UI_CONFIG.COLORS.SURFACE} />
            ) : (
              <Text style={styles.buttonText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={handleBackToLogin}
            disabled={isLoading}>
            <Text style={styles.secondaryButtonText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.COLORS.BACKGROUND,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: UI_CONFIG.SPACING.LG,
  },
  title: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES['3XL'],
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: UI_CONFIG.SPACING.SM,
  },
  subtitle: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.LG,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: UI_CONFIG.SPACING['3XL'],
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: UI_CONFIG.COLORS.SURFACE,
    borderRadius: UI_CONFIG.BORDER_RADIUS.DEFAULT,
    borderWidth: 1,
    borderColor: UI_CONFIG.COLORS.BORDER,
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    paddingVertical: UI_CONFIG.SPACING.MD,
    marginBottom: UI_CONFIG.SPACING.MD,
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
  },
  button: {
    borderRadius: UI_CONFIG.BORDER_RADIUS.MD,
    paddingVertical: UI_CONFIG.SPACING.MD,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: UI_CONFIG.SPACING.MD,
  },
  primaryButton: {
    backgroundColor: UI_CONFIG.COLORS.PRIMARY,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: UI_CONFIG.COLORS.PRIMARY,
  },
  buttonText: {
    color: UI_CONFIG.COLORS.SURFACE,
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
  },
  secondaryButtonText: {
    color: UI_CONFIG.COLORS.PRIMARY,
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
  },
});