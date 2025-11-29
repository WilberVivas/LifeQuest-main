import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  AccessibilityProps,
} from 'react-native';
import { Svg, Path } from 'react-native-svg';
import { UI_CONFIG } from '../../config/constants';

interface EmptyStateProps extends AccessibilityProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
  icon?: 'search' | 'habits' | 'progress' | 'default';
}

const icons: Record<NonNullable<EmptyStateProps['icon']>, JSX.Element> = {
  search: (
    <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
      <Path
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
        fill={UI_CONFIG.COLORS.TEXT_SECONDARY}
      />
    </Svg>
  ),
  habits: (
    <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
        fill={UI_CONFIG.COLORS.TEXT_SECONDARY}
      />
    </Svg>
  ),
  progress: (
    <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
      <Path
        d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"
        fill={UI_CONFIG.COLORS.TEXT_SECONDARY}
      />
    </Svg>
  ),
  default: (
    <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
        fill={UI_CONFIG.COLORS.TEXT_SECONDARY}
      />
    </Svg>
  ),
};

const EmptyStateComponent: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  style,
  icon = 'default',
  ...props
}) => {
  const iconElement = useMemo(() => icons[icon] || icons.default, [icon]);

  return (
    <View
      style={[styles.container, style]}
      accessible={true}
      accessibilityLabel={`${title}. ${description}`}
      {...props}
    >
      <View style={styles.iconContainer}>{iconElement}</View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      {actionLabel && onAction && (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
        >
          <Text style={styles.actionButtonText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const EmptyState = React.memo(EmptyStateComponent);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: UI_CONFIG.SPACING.XL,
    paddingVertical: UI_CONFIG.SPACING['3XL'],
  },
  iconContainer: {
    marginBottom: UI_CONFIG.SPACING.LG,
    opacity: 0.6,
  },
  title: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.XL,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: UI_CONFIG.SPACING.SM,
  },
  description: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight:
      UI_CONFIG.TYPOGRAPHY.LINE_HEIGHTS.RELAXED *
      UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    marginBottom: UI_CONFIG.SPACING.LG,
  },
  actionButton: {
    backgroundColor: UI_CONFIG.COLORS.PRIMARY,
    borderRadius: UI_CONFIG.BORDER_RADIUS.MD,
    paddingHorizontal: UI_CONFIG.SPACING.LG,
    paddingVertical: UI_CONFIG.SPACING.MD,
    marginTop: UI_CONFIG.SPACING.SM,
  },
  actionButtonText: {
    color: UI_CONFIG.COLORS.SURFACE,
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.BASE,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
  },
});
