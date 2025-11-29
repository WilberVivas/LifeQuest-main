import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MainNavigator from './MainNavigator';
import StoreScreen from '../screens/main/StoreScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import { UI_CONFIG } from '../config/constants';
// import TabBarIcon from '../components/navigation/TabBarIcon'; // Assuming you have this

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                // This is a placeholder for your icon component
                let iconName = 'home'; // default icon
                if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                else if (route.name === 'Store') iconName = focused ? 'cart' : 'cart-outline';
                else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                // return <TabBarIcon name={iconName} color={color} size={size} />;
                return null; // Returning null since TabBarIcon is not implemented
            },
            tabBarActiveTintColor: UI_CONFIG.COLORS.PRIMARY,
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
            tabBarStyle: {
                backgroundColor: UI_CONFIG.COLORS.SURFACE,
            }
        })}
    >
      <Tab.Screen name="Home" component={MainNavigator} />
      <Tab.Screen name="Store" component={StoreScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
