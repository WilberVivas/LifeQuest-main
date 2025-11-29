import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  AccessibilityProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { UI_CONFIG } from '../../config/constants';

interface SearchBarProps extends AccessibilityProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
  onClear?: () => void;
}

const SearchBarComponent: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search habits...',
  style,
  onClear,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = useCallback(() => {
    onChangeText('');
    onClear?.();
  }, [onChangeText, onClear]);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  return (
    <View
      style={[styles.container, style, isFocused && styles.containerFocused]}
      {...props}
    >
      <Icon
        name="magnify"
        size={20}
        color={UI_CONFIG.COLORS.TEXT_SECONDARY}
        style={styles.searchIcon}
      />

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={UI_CONFIG.COLORS.TEXT_SECONDARY}
        onFocus={handleFocus}
        onBlur={handleBlur}
        returnKeyType="search"
        accessibilityRole="search"
        accessibilityLabel={placeholder}
        accessibilityHint="Type here to search for items"
      />

      {value.length > 0 && (
        <TouchableOpacity
          onPress={handleClear}
          style={styles.clearButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel="Clear search text"
        >
          <Icon
            name="close-circle"
            size={18}
            color={UI_CONFIG.COLORS.TEXT_SECONDARY}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export const SearchBar = React.memo(SearchBarComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UI_CONFIG.COLORS.SURFACE,
    borderRadius: UI_CONFIG.BORDER_RADIUS.LG,
    borderWidth: 1,
    borderColor: UI_CONFIG.COLORS.BORDER,
    paddingHorizontal: UI_CONFIG.SPACING.MD,
    height: 48,
    ...UI_CONFIG.SHADOWS.SM,
  },
  containerFocused: {
    borderColor: UI_CONFIG.COLORS.PRIMARY,
    borderWidth: 2,
  },
  searchIcon: {
    marginRight: UI_CONFIG.SPACING.SM,
  },
  input: {
    flex: 1,
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
  },
  clearButton: {
    marginLeft: UI_CONFIG.SPACING.SM,
    padding: UI_CONFIG.SPACING.XS,
  },
});
