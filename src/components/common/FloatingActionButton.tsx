import React, { useCallback } from 'react';
import {
  TouchableOpacity,
  Animated,
  StyleSheet,
  ViewStyle,
  AccessibilityProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { UI_CONFIG } from '../../config/constants';

interface FloatingActionButtonProps extends AccessibilityProps {
  onPress: () => void;
  style?: ViewStyle;
  icon?: string;
  size?: number;
  color?: string;
  disabled?: boolean;
  accessibilityLabel: string; // Made mandatory for better a11y
}

const FloatingActionButtonComponent: React.FC<FloatingActionButtonProps> = ({
  onPress,
  style,
  icon = 'plus',
  size = 24,
  color = UI_CONFIG.COLORS.SURFACE,
  disabled = false,
  accessibilityLabel,
  ...props
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 200,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        { transform: [{ scale: scaleAnim }] },
        disabled && styles.disabled,
      ]}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled }}
        {...props}
      >
        <Icon name={icon} size={size} color={color} />
      </TouchableOpacity>
    </Animated.View>
  );
};

export const FloatingActionButton = React.memo(FloatingActionButtonComponent);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: UI_CONFIG.SPACING.XL,
    right: UI_CONFIG.SPACING.XL,
    zIndex: 1000,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: UI_CONFIG.BORDER_RADIUS.FULL,
    backgroundColor: UI_CONFIG.COLORS.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    ...UI_CONFIG.SHADOWS.LG,
    elevation: 8,
  },
  disabled: {
    opacity: 0.6,
  },
});
