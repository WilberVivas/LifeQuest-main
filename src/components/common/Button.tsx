import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  GestureResponderEvent,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { UI_CONFIG } from '../../../config/constants';

interface FilterButtonProps {
  onPress: (event: GestureResponderEvent) => void;
  onClear: (event: GestureResponderEvent) => void;
  label: string;
  iconName: string;
  isActive: boolean;
}

export const FilterButton: React.FC<FilterButtonProps> = React.memo(
  ({ onPress, onClear, label, iconName, isActive }) => {
    const textColor = isActive ? UI_CONFIG.COLORS.SURFACE : UI_CONFIG.COLORS.TEXT_PRIMARY;

    return (
      <TouchableOpacity
        style={[styles.filterButton, isActive && styles.filterButtonActive]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Filter by ${label}`}
        accessibilityState={{ selected: isActive }}
      >
        <Icon name={iconName} size={16} color={textColor} />
        <Text style={[styles.filterButtonText, isActive && { color: textColor }]}>
          {label}
        </Text>
        {isActive && (
          <TouchableOpacity onPress={onClear} accessibilityLabel={`Clear ${label} filter`}>
            <Icon name="close" size={16} color={textColor} />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: UI_CONFIG.COLORS.SURFACE,
        borderRadius: UI_CONFIG.BORDER_RADIUS.MD,
        borderWidth: 1,
        borderColor: UI_CONFIG.COLORS.BORDER,
        paddingHorizontal: UI_CONFIG.SPACING.MD,
        paddingVertical: UI_CONFIG.SPACING.SM,
        gap: UI_CONFIG.SPACING.XS,
      },
      filterButtonActive: {
        backgroundColor: UI_CONFIG.COLORS.PRIMARY,
        borderColor: UI_CONFIG.COLORS.PRIMARY,
      },
      filterButtonText: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
        color: UI_CONFIG.COLORS.TEXT_PRIMARY,
      },
});