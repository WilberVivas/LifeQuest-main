import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/main/DashboardScreen';
import { HabitsScreen } from '../screens/main/HabitsScreen';
import { HabitDetailScreen } from '../screens/habit/HabitDetailScreen';
import { CreateHabitScreen } from '../screens/habit/CreateHabitScreen';
import { MainStackParamList } from './types';

const Stack = createStackNavigator<MainStackParamList>();

const MainNavigator = () => {
  return (
    <Stack.Navigator 
        screenOptions={{
            headerShown: false, // We will use custom headers in screens
        }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Habits" component={HabitsScreen} />
      <Stack.Screen 
        name="HabitDetail" 
        component={HabitDetailScreen} 
        options={{ headerShown: true, title: 'Habit Details' }} // Example of overriding
      />
      <Stack.Screen 
        name="CreateHabit" 
        component={CreateHabitScreen} 
        options={{ headerShown: true, title: 'Create New Habit' }}
      />
    </Stack.Navigator>
  );
};

export default MainNavigator;
