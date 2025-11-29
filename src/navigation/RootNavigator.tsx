import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator'; // Assuming this navigator exists for login/signup
import { selectIsAuthenticated, selectUserLoading, setUser } from '../redux/slices/userSlice';
import { AuthService } from '../services/AuthService';
import { AppDispatch } from '../redux/store';
import { ActivityIndicator, View } from 'react-native';

const RootNavigator = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectUserLoading);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // On app start, check the auth state
    const unsubscribe = AuthService.onAuthStateChanged(user => {
        dispatch(setUser(user ? { uid: user.uid, email: user.email, displayName: user.displayName } : null));
    });

    return unsubscribe; // Cleanup subscription on unmount
  }, [dispatch]);

  if (isLoading) {
    // Splash screen or loading indicator
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
        </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default RootNavigator;
