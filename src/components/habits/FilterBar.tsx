import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { UI_CONFIG } from '../../config/constants';
import type { HabitCategory, HabitDifficulty } from '../../types';
import { getCategoryConfig } from '../../data/habitCategories';
import { CategoryModal } from './modals/CategoryModal';
import { DifficultyModal } from './modals/DifficultyModal';
import { FilterButton } from './buttons/FilterButton';

interface FilterBarProps {
  selectedCategory?: HabitCategory;
  selectedDifficulty?: HabitDifficulty;
  onCategoryChange: (category?: HabitCategory) => void;
  onDifficultyChange: (difficulty?: HabitDifficulty) => void;
  onReset: () => void;
}

const difficultyLabels: Record<HabitDifficulty, string> = {
    1: 'Easy',
    2: 'Medium',
    3: 'Hard',
    4: 'Epic',
};

const FilterBarComponent: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedDifficulty,
  onCategoryChange,
  onDifficultyChange,
  onReset,
}) => {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDifficultyModal, setShowDifficultyModal] = useState(false);

  const handleCategorySelect = useCallback((category?: HabitCategory) => {
    onCategoryChange(category);
    setShowCategoryModal(false);
  }, [onCategoryChange]);

  const handleDifficultySelect = useCallback((difficulty?: HabitDifficulty) => {
    onDifficultyChange(difficulty);
    setShowDifficultyModal(false);
  }, [onDifficultyChange]);

  const hasActiveFilters = useMemo(() => !!(selectedCategory || selectedDifficulty), [
    selectedCategory,
    selectedDifficulty,
  ]);

  const categoryLabel = useMemo(() => 
    selectedCategory ? getCategoryConfig(selectedCategory).name : 'Category', 
    [selectedCategory]
  );

  const difficultyLabel = useMemo(() => 
    selectedDifficulty ? difficultyLabels[selectedDifficulty] : 'Difficulty',
    [selectedDifficulty]
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        <FilterButton
          onPress={() => setShowCategoryModal(true)}
          onClear={() => onCategoryChange(undefined)}
          label={categoryLabel}
          iconName="filter-variant"
          isActive={!!selectedCategory}
        />
        <FilterButton
          onPress={() => setShowDifficultyModal(true)}
          onClear={() => onDifficultyChange(undefined)}
          label={difficultyLabel}
          iconName="signal"
          isActive={!!selectedDifficulty}
        />
        {hasActiveFilters && (
          <TouchableOpacity style={styles.resetButton} onPress={onReset}>
            <Icon name="refresh" size={16} color={UI_CONFIG.COLORS.ERROR} />
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        )}
      </View>

      <CategoryModal
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        selectedCategory={selectedCategory}
        onSelect={handleCategorySelect}
      />
      <DifficultyModal
        visible={showDifficultyModal}
        onClose={() => setShowDifficultyModal(false)}
        selectedDifficulty={selectedDifficulty}
        onSelect={handleDifficultySelect}
      />
    </View>
  );
}

export const FilterBar = React.memo(FilterBarComponent);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    paddingVertical: UI_CONFIG.SPACING.SM,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: UI_CONFIG.SPACING.SM,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    paddingVertical: UI_CONFIG.SPACING.SM,
    gap: UI_CONFIG.SPACING.XS,
  },
  resetButtonText: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.ERROR,
  },
});
