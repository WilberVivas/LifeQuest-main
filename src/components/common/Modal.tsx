import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { UI_CONFIG } from '../../../config/constants';
import type { HabitCategory } from '../../../types';
import { getAllCategories, getCategoryConfig } from '../../../data/habitCategories';

interface CategoryModalProps {
  visible: boolean;
  onClose: () => void;
  selectedCategory?: HabitCategory;
  onSelect: (category?: HabitCategory) => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = React.memo(
  ({ visible, onClose, selectedCategory, onSelect }) => {
    const categories = getAllCategories();
    const data = ['all', ...categories];

    const renderItem = ({ item }: { item: string }) => {
      const isAll = item === 'all';
      const config = isAll ? null : getCategoryConfig(item as HabitCategory);
      const isSelected = isAll ? !selectedCategory : selectedCategory === item;

      return (
        <TouchableOpacity
          style={[styles.modalItem, isSelected && styles.modalItemSelected]}
          onPress={() => onSelect(isAll ? undefined : (item as HabitCategory))}
          accessibilityRole="button"
          accessibilityState={{ selected: isSelected }}
        >
          {config && (
            <Icon
              name={config.icon as any}
              size={20}
              color={isSelected ? UI_CONFIG.COLORS.SURFACE : config.color}
            />
          )}
          <Text style={[styles.modalItemText, isSelected && styles.modalItemTextSelected]}>
            {isAll ? 'All Categories' : config?.name}
          </Text>
        </TouchableOpacity>
      );
    };

    return (
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Category</Text>
              <TouchableOpacity onPress={onClose}>
                <Icon name="close" size={24} color={UI_CONFIG.COLORS.TEXT_PRIMARY} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={data}
              keyExtractor={(i) => i}
              renderItem={renderItem}
            />
          </View>
        </View>
      </Modal>
    );
  }
);

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
      },
      modalContent: {
        backgroundColor: UI_CONFIG.COLORS.SURFACE,
        borderTopLeftRadius: UI_CONFIG.BORDER_RADIUS.LG,
        borderTopRightRadius: UI_CONFIG.BORDER_RADIUS.LG,
        maxHeight: '50%',
      },
      modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: UI_CONFIG.SPACING.LG,
        paddingVertical: UI_CONFIG.SPACING.MD,
        borderBottomWidth: 1,
        borderBottomColor: UI_CONFIG.COLORS.BORDER,
      },
      modalTitle: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.LG,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
        color: UI_CONFIG.COLORS.TEXT_PRIMARY,
      },
      modalItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: UI_CONFIG.SPACING.LG,
        paddingVertical: UI_CONFIG.SPACING.MD,
        gap: UI_CONFIG.SPACING.MD,
      },
      modalItemSelected: {
        backgroundColor: UI_CONFIG.COLORS.PRIMARY,
      },
      modalItemText: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
        color: UI_CONFIG.COLORS.TEXT_PRIMARY,
      },
      modalItemTextSelected: {
        color: UI_CONFIG.COLORS.SURFACE,
      },
  });