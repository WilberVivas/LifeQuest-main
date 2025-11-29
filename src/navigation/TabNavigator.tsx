import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type { MainTabParamList } from '../types/navigation';
import { UI_CONFIG } from '../config/constants';
import { HabitsScreen } from '../screens/main/HabitsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Placeholder screens
function DashboardScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Dashboard Screen</Text>
    </View>
  );
}

function AvatarScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Avatar Screen</Text>
    </View>
  );
}

function StoreScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Store Screen</Text>
    </View>
  );
}

function ProgressScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Progress Screen</Text>
    </View>
  );
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Habits':
              iconName = focused ? 'check-circle' : 'check-circle-outline';
              break;
            case 'Avatar':
              iconName = focused ? 'account' : 'account-outline';
              break;
            case 'Store':
              iconName = focused ? 'shopping' : 'shopping-outline';
              break;
            case 'Progress':
              iconName = focused ? 'chart-line' : 'chart-line-variant';
              break;
            default:
              iconName = 'help-circle-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: UI_CONFIG.COLORS.PRIMARY,
        tabBarInactiveTintColor: UI_CONFIG.COLORS.TEXT_SECONDARY,
        tabBarStyle: {
          backgroundColor: UI_CONFIG.COLORS.SURFACE,
          borderTopWidth: 1,
          borderTopColor: UI_CONFIG.COLORS.BORDER,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarLabelStyle: {
          fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.XS,
          fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
          tabBarLabel: 'Inicio',
        }}
      />
      <Tab.Screen
        name="Habits"
        component={HabitsScreen}
        options={{
          title: 'Habits',
          tabBarLabel: 'Hábitos',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Avatar"
        component={AvatarScreen}
        options={{
          title: 'Avatar',
          tabBarLabel: 'Avatar',
        }}
      />
      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{
          title: 'Store',
          tabBarLabel: 'Tienda',
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: 'Progress',
          tabBarLabel: 'Progreso',
        }}
      />
    </Tab.Navigator>
  );
}