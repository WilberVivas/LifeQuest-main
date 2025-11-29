import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { HabitService } from '../../services/HabitService';
import { selectUser } from '../../redux/slices/userSlice';
import { selectHabits } from '../../redux/slices/habitsSlice';
import { UI_CONFIG } from '../../config/constants';
import { MainStackScreenProps } from '../../navigation/types';
import { Habit, HabitCategory, HabitFrequency, VerificationSystem } from '../../types';
// Mock picker components - in a real app, you'd build these
const MockPicker = ({ label, value, onValueChange, items }) => (
    <View style={styles.pickerContainer}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.pickerRow}>
            {items.map(item => (
                <TouchableOpacity 
                    key={item.value} 
                    style={[styles.pickerItem, value === item.value && styles.pickerItemSelected]}
                    onPress={() => onValueChange(item.value)}>
                    <Text style={[styles.pickerItemText, value === item.value && styles.pickerItemSelectedText]}>{item.label}</Text>
                </TouchableOpacity>
            ))}
        </View>
    </View>
);

export function CreateHabitScreen() {
  const route = useRoute<MainStackScreenProps<'CreateHabit'>['route']>();
  const navigation = useNavigation();
  const habitId = route.params?.habitId;
  const isEditMode = !!habitId;

  const user = useSelector(selectUser);
  const habits = useSelector(selectHabits);
  const habitToEdit = isEditMode ? habits.find(h => h.id === habitId) : null;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HabitCategory>('health');
  const [difficulty, setDifficulty] = useState(1);
  const [frequency, setFrequency] = useState<HabitFrequency>({ type: 'daily' });
  const [verification, setVerification] = useState<VerificationSystem>('self-declare');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (habitToEdit) {
      setName(habitToEdit.name);
      setDescription(habitToEdit.description || '');
      setCategory(habitToEdit.category);
      setDifficulty(habitToEdit.difficulty);
      setFrequency(habitToEdit.frequency);
      setVerification(habitToEdit.verificationSystem);
      navigation.setOptions({ title: 'Edit Habit' });
    }
  }, [habitToEdit, navigation]);

  const validateForm = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Habit name is required.');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!user || !validateForm()) return;

    setLoading(true);
    const habitData: Omit<Habit, 'id'> = {
      name,
      description,
      category,
      difficulty,
      frequency,
      verificationSystem: verification,
      createdAt: new Date(),
      streakCount: habitToEdit?.streakCount ?? 0,
      completionHistory: habitToEdit?.completionHistory ?? [],
      lastCompleted: habitToEdit?.lastCompleted
    };

    let result;
    if (isEditMode && habitId) {
      result = await HabitService.updateHabit(user.uid, habitId, habitData);
    } else {
      result = await HabitService.createHabit(user.uid, habitData);
    }

    setLoading(false);
    if (result.status === 'success') {
      navigation.goBack();
    } else {
      Alert.alert('Error', result.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Habit Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g., Drink 2L of water" />

      <Text style={styles.label}>Description (Optional)</Text>
      <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} multiline placeholder="Why is this habit important?" />

      <MockPicker 
        label="Category"
        value={category}
        onValueChange={setCategory}
        items={[{label: 'Health', value: 'health'}, {label: 'Fitness', value: 'fitness'}, {label: 'Mind', value: 'mind'}]}
      />

      <MockPicker 
        label="Difficulty"
        value={difficulty}
        onValueChange={setDifficulty}
        items={[{label: 'Easy', value: 1}, {label: 'Med', value: 2}, {label: 'Hard', value: 3}, {label: 'Pro', value: 4}]}
      />
      
      {/* Add pickers for Frequency and Verification as needed */}

      <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
        <Text style={styles.saveButtonText}>{loading ? 'Saving...' : (isEditMode ? 'Update Habit' : 'Create Habit')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: UI_CONFIG.SPACING.LG, backgroundColor: UI_CONFIG.COLORS.BACKGROUND },
    label: { fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.SEMIBOLD, color: UI_CONFIG.COLORS.TEXT_SECONDARY, marginBottom: UI_CONFIG.SPACING.SM, marginTop: UI_CONFIG.SPACING.MD },
    input: { backgroundColor: UI_CONFIG.COLORS.SURFACE, paddingHorizontal: 15, paddingVertical: 12, borderRadius: 10, fontSize: 16, color: UI_CONFIG.COLORS.TEXT_PRIMARY, borderWidth: 1, borderColor: UI_CONFIG.COLORS.BORDER },
    textArea: { height: 100, textAlignVertical: 'top' },
    saveButton: { backgroundColor: UI_CONFIG.COLORS.PRIMARY, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: UI_CONFIG.SPACING.XL },
    saveButtonText: { color: '#FFF', fontSize: 18, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    pickerContainer: { marginTop: UI_CONFIG.SPACING.MD },
    pickerRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: UI_CONFIG.SPACING.SM },
    pickerItem: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, backgroundColor: UI_CONFIG.COLORS.SURFACE, borderWidth: 1, borderColor: UI_CONFIG.COLORS.BORDER },
    pickerItemSelected: { backgroundColor: UI_CONFIG.COLORS.PRIMARY, borderColor: UI_CONFIG.COLORS.PRIMARY },
    pickerItemText: { color: UI_CONFIG.COLORS.TEXT_PRIMARY },
    pickerItemSelectedText: { color: '#FFF' },
});
