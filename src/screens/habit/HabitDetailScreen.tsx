import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { selectHabits } from '../../redux/slices/habitsSlice';
import { HabitService } from '../../services/HabitService';
import { selectUser } from '../../redux/slices/userSlice';
import { UI_CONFIG } from '../../config/constants';
import { MainStackScreenProps } from '../../navigation/types';
import { getCategoryConfig } from '../../data/habitCategories';
import { getDifficultyConfig } from '../../config/difficultyLevels'; // Assuming this exists

// A simple component to render a calendar-like view of completions
const StreakGraph = ({ completionHistory = [] }: { completionHistory: Date[] }) => {
    // This is a simplified view. A real app might use a library for a better visualization.
    const days = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toISOString().split('T')[0];
    }).reverse();

    const completedDays = new Set(completionHistory.map(d => d.toISOString().split('T')[0]));

    return (
        <View style={styles.streakContainer}>
            {days.map(day => (
                <View 
                    key={day} 
                    style={[styles.streakDay, completedDays.has(day) && styles.streakDayCompleted]}
                />
            ))}
        </View>
    );
}

export function HabitDetailScreen() {
  const route = useRoute<MainStackScreenProps<'HabitDetail'>['route']>();
  const navigation = useNavigation<MainStackScreenProps<'HabitDetail'>['navigation']>();
  const { habitId } = route.params;

  const user = useSelector(selectUser);
  const habits = useSelector(selectHabits);
  const habit = habits.find((h) => h.id === habitId);

  if (!habit) {
    return (
      <View style={styles.centered}>
        <Text>Habit not found or has been deleted.</Text>
      </View>
    );
  }

  const handleDelete = () => {
    if (!user) return;
    Alert.alert('Delete Habit', 'Are you sure?', [
        { text: 'Cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
            HabitService.deleteHabit(user.uid, habit.id)
                .then(() => navigation.goBack());
        } },
    ]);
  }

  const categoryConfig = getCategoryConfig(habit.category);
  const difficultyConfig = getDifficultyConfig(habit.difficulty);

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.header, { backgroundColor: categoryConfig.color }]}>
        <Text style={styles.headerTitle}>{habit.name}</Text>
        <Text style={styles.headerSubtitle}>{categoryConfig.name} - {difficultyConfig.name}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>{habit.description}</Text>

        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weekly Streak</Text>
            <StreakGraph completionHistory={habit.completionHistory || []} />
        </View>
        
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Details</Text>
            <Text>Frequency: {habit.frequency.type}</Text>
            {/* Add more details as needed */}
        </View>

        <View style={styles.actions}>
            <TouchableOpacity style={styles.button} onPress={() => { /* Placeholder for photo verification */ }}>
                <Text style={styles.buttonText}>Verify Completion</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CreateHabit', { habitId: habit.id })}>
                <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
                <Text style={[styles.buttonText, styles.deleteButtonText]}>Delete</Text>
            </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: UI_CONFIG.COLORS.BACKGROUND },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { padding: UI_CONFIG.SPACING.XL, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
    headerTitle: { fontSize: 28, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD, color: '#FFF', marginBottom: 4 },
    headerSubtitle: { fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.SEMIBOLD, color: '#FFF', opacity: 0.9 },
    content: { padding: UI_CONFIG.SPACING.LG },
    description: { fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR, marginBottom: UI_CONFIG.SPACING.LG, lineHeight: 24 },
    section: { marginBottom: UI_CONFIG.SPACING.LG },
    sectionTitle: { fontSize: 20, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD, marginBottom: UI_CONFIG.SPACING.MD, color: UI_CONFIG.COLORS.TEXT_PRIMARY },
    streakContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
    streakDay: { width: 20, height: 20, borderRadius: 4, backgroundColor: UI_CONFIG.COLORS.DISABLED, margin: 2 },
    streakDayCompleted: { backgroundColor: UI_CONFIG.COLORS.SUCCESS },
    actions: { marginTop: UI_CONFIG.SPACING.XL, borderTopWidth: 1, borderTopColor: UI_CONFIG.COLORS.BORDER, paddingTop: UI_CONFIG.SPACING.LG },
    button: { backgroundColor: UI_CONFIG.COLORS.PRIMARY, padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
    buttonText: { color: '#FFF', fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    deleteButton: { backgroundColor: UI_CONFIG.COLORS.ERROR },
    deleteButtonText: { color: '#FFF' },
});
