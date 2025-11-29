import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
  AccessibilityProps,
  ViewStyle,
} from 'react-native';
import { UI_CONFIG } from '../../config/constants';

interface ProgressBarProps extends AccessibilityProps {
  value: number; // 0-1
  height?: number;
  color?: string;
  backgroundColor?: string;
  animated?: boolean;
  animationDuration?: number;
  style?: ViewStyle;
}

const ProgressBarComponent: React.FC<ProgressBarProps> = ({
  value,
  height = 8,
  color = UI_CONFIG.COLORS.PRIMARY,
  backgroundColor = UI_CONFIG.COLORS.BORDER,
  animated = true,
  animationDuration = 500,
  style,
  ...props
}) => {
  const animatedValue = useRef(new Animated.Value(value)).current;

  useEffect(() => {
    // Stop any ongoing animation before starting a new one
    animatedValue.stopAnimation();

    const animation = Animated.timing(animatedValue, {
      toValue: Math.max(0, Math.min(1, value)), // Clamp value between 0 and 1
      duration: animationDuration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // width animation is not supported by native driver
    });

    if (animated) {
      animation.start();
    } else {
      animatedValue.setValue(value);
    }

    return () => {
      // Cleanup: Stop the animation when the component unmounts or deps change
      animation.stop();
    };
  }, [value, animated, animationDuration, animatedValue]);

  const widthInterpolation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const clampedValue = Math.round(Math.max(0, Math.min(1, value)) * 100);

  return (
    <View
      style={[styles.container, { height, backgroundColor }, style]}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityValue={{ now: clampedValue, min: 0, max: 100 }}
      {...props}
    >
      <Animated.View
        style={[
          styles.progress,
          {
            width: widthInterpolation,
            backgroundColor: color,
          },
        ]}
      />
    </View>
  );
};

export const ProgressBar = React.memo(ProgressBarComponent);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: UI_CONFIG.BORDER_RADIUS.FULL,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    borderRadius: UI_CONFIG.BORDER_RADIUS.FULL,
  },
});
