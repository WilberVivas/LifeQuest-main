import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import {
  selectHabits,
  selectHabitsLoading,
  selectHabitsError,
  selectHabitsInitialized,
  listenToHabits,
  unsubscribeFromHabits,
} from '../../redux/slices/habitsSlice';
import { completeHabitAndUpdateProgress } from '../../redux/slices/progressSlice';
import { selectUser } from '../../redux/slices/userSlice';
import { HabitService } from '../../services/HabitService';

import { HabitCard } from '../../components/habits/HabitCard';
import { SearchBar } from '../../components/common/SearchBar';
import { FilterBar } from '../../components/habits/FilterBar';
import { EmptyState } from '../../components/common/EmptyState';
import { FloatingActionButton } from '../../components/common/FloatingActionButton';
import { UI_CONFIG } from '../../config/constants';
import type { Habit, HabitCategory } from '../../types';
import type { MainStackScreenProps } from '../../navigation/types';

export function HabitsScreen({ navigation }: MainStackScreenProps<'Habits'>) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const habits = useSelector(selectHabits);
  const isLoading = useSelector(selectHabitsLoading);
  const error = useSelector(selectHabitsError);
  const initialized = useSelector(selectHabitsInitialized);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<HabitCategory | undefined>();
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | undefined>();

  useEffect(() => {
    if (user?.uid && !initialized) {
      dispatch(listenToHabits(user.uid));
    }

    return () => {
        // On unmount, unsubscribe from the listener
        dispatch(unsubscribeFromHabits());
    };
  }, [user, initialized, dispatch]);

  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      const searchMatch = searchQuery ? habit.name.toLowerCase().includes(searchQuery.toLowerCase()) : true;
      const categoryMatch = selectedCategory ? habit.category === selectedCategory : true;
      const difficultyMatch = selectedDifficulty ? habit.difficulty === selectedDifficulty : true;
      return searchMatch && categoryMatch && difficultyMatch;
    });
  }, [habits, searchQuery, selectedCategory, selectedDifficulty]);

  const handleCompleteHabit = (habit: Habit) => {
    if (!user) return;
    Alert.alert('Complete Habit', 'Mark this habit as completed for today?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Complete',
        onPress: () => {
          dispatch(completeHabitAndUpdateProgress({ userId: user.uid, habit }));
          // Maybe show a success toast here instead of another alert
        },
      },
    ]);
  };

  const handleEditHabit = (habitId: string) => {
    navigation.navigate('CreateHabit', { habitId });
  };

  const handleDeleteHabit = (habitId: string) => {
    if (!user) return;
    Alert.alert('Delete Habit', 'Are you sure you want to permanently delete this habit?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => HabitService.deleteHabit(user.uid, habitId) },
    ]);
  };

  const handleCreateHabit = () => {
    navigation.navigate('CreateHabit');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory(undefined);
    setSelectedDifficulty(undefined);
  };

  const renderHabitCard = ({ item }: { item: Habit }) => (
    <HabitCard
      habit={item}
      onComplete={() => handleCompleteHabit(item)} // Pass the full habit object
      onPress={() => navigation.navigate('HabitDetail', { habitId: item.id })}
      onEdit={() => handleEditHabit(item.id)}
      onDelete={() => handleDeleteHabit(item.id)}
      // Assuming HabitCard is adapted to have onEdit and onDelete props
    />
  );

  const renderEmptyState = () => {
    if (isLoading && !initialized) { // Show loading only on initial load
      return <ActivityIndicator size="large" color={UI_CONFIG.COLORS.PRIMARY} style={{marginTop: 50}} />;
    }
    if (error) {
      return <EmptyState icon="alert" title="Error" description={error} />;
    }
    if (habits.length > 0 && filteredHabits.length === 0) {
        return <EmptyState icon="search" title="No Matches" description="No habits match your current filters." actionLabel="Clear Filters" onAction={handleResetFilters} />;
    }
    if (habits.length === 0) {
      return <EmptyState icon="plus-circle" title="No Habits Yet" description="Create your first habit to start your journey." actionLabel="Create Habit" onAction={handleCreateHabit} />;
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filteredHabits}
        keyExtractor={(item) => item.id}
        renderItem={renderHabitCard}
        ListHeaderComponent={
            <>
                <Text style={styles.title}>My Habits</Text>
                <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search habits..." />
                <FilterBar
                    selectedCategory={selectedCategory}
                    selectedDifficulty={selectedDifficulty}
                    onCategoryChange={setSelectedCategory}
                    onDifficultyChange={setSelectedDifficulty}
                    onReset={handleResetFilters}
                />
            </>
        }
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
      />

      <FloatingActionButton
        onPress={handleCreateHabit}
        icon="plus"
        visible={!isLoading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.COLORS.BACKGROUND,
  },
  title: {
    fontSize: 32,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    marginBottom: UI_CONFIG.SPACING.MD,
    marginTop: UI_CONFIG.SPACING.SM,
  },
  listContent: {
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    paddingBottom: 100, // Space for FAB
  },
});
