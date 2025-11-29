import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ProgressBar } from '../common/ProgressBar';
import { UI_CONFIG } from '../../config/constants';
import type { Habit, HabitCategory, HabitDifficulty } from '../../types';
import { getCategoryConfig } from '../../data/habitCategories';

interface HabitCardProps {
  habit: Habit;
  onComplete: (habitId: string) => void;
  onPress?: (habit: Habit) => void;
  isCompletedToday?: boolean;
  progress?: number;
}

export function HabitCard({
  habit,
  onComplete,
  onPress,
  isCompletedToday = false,
  progress = 0,
}: HabitCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [completionAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));

  const categoryConfig = getCategoryConfig(habit.category);
  const difficultyLabels = {
    1: 'Easy',
    2: 'Medium',
    3: 'Hard',
    4: 'Epic',
  };

  const difficultyColors = {
    1: UI_CONFIG.COLORS.SUCCESS,
    2: UI_CONFIG.COLORS.WARNING,
    3: UI_CONFIG.COLORS.ERROR,
    4: UI_CONFIG.COLORS.SECONDARY,
  };

  useEffect(() => {
    if (isCompletedToday && !isAnimating) {
      triggerCompletionAnimation();
    }
  }, [isCompletedToday]);

  const triggerCompletionAnimation = () => {
    setIsAnimating(true);
    
    Animated.sequence([
      Animated.timing(completionAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.timing(completionAnim, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIsAnimating(false);
    });
  };

  const handleComplete = () => {
    if (!isCompletedToday && !isAnimating) {
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }).start(() => {
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          tension: 200,
          useNativeDriver: true,
        }).start(() => {
          onComplete(habit.id);
        });
      });
    }
  };

  const handlePress = () => {
    if (onPress && !isAnimating) {
      onPress(habit);
    }
  };

  const backgroundColor = completionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [UI_CONFIG.COLORS.SURFACE, UI_CONFIG.COLORS.SUCCESS],
  });

  const textColor = completionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [UI_CONFIG.COLORS.TEXT_PRIMARY, UI_CONFIG.COLORS.SURFACE],
  });

  const secondaryTextColor = completionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [UI_CONFIG.COLORS.TEXT_SECONDARY, UI_CONFIG.COLORS.SURFACE],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor },
        { transform: [{ scale: scaleAnim }] },
        UI_CONFIG.SHADOWS.DEFAULT,
      ]}>
      <TouchableOpacity
        style={styles.content}
        onPress={handlePress}
        activeOpacity={onPress ? 0.7 : 1}
        disabled={!onPress}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Icon
              name={categoryConfig.icon as any}
              size={24}
              color={categoryConfig.color}
            />
          </View>
          
          <View style={styles.titleContainer}>
            <Animated.Text style={[styles.title, { color: textColor }]} numberOfLines={1}>
              {habit.name}
            </Animated.Text>
            <View style={styles.metaContainer}>
              <Animated.Text style={[styles.category, { color: secondaryTextColor }]}>
                {categoryConfig.name}
              </Animated.Text>
              <View style={styles.difficultyBadge}>
                <View
                  style={[
                    styles.difficultyDot,
                    { backgroundColor: difficultyColors[habit.difficulty] },
                  ]}
                />
                <Animated.Text style={[styles.difficultyText, { color: secondaryTextColor }]}>
                  {difficultyLabels[habit.difficulty]}
                </Animated.Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.completeButton,
              isCompletedToday && styles.completeButtonCompleted,
            ]}
            onPress={handleComplete}
            disabled={isCompletedToday || isAnimating}>
            <Icon
              name={isCompletedToday ? 'check-circle' : 'circle-outline'}
              size={28}
              color={
                isCompletedToday
                  ? UI_CONFIG.COLORS.SUCCESS
                  : UI_CONFIG.COLORS.PRIMARY
              }
            />
          </TouchableOpacity>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Animated.Text style={[styles.progressLabel, { color: secondaryTextColor }]}>
              Progress
            </Animated.Text>
            <Animated.Text style={[styles.progressValue, { color: textColor }]}>
              {Math.round(progress * 100)}%
            </Animated.Text>
          </View>
          <ProgressBar
            value={progress}
            height={6}
            color={categoryConfig.color}
            animated={true}
            animationDuration={800}
          />
        </View>

        <View style={styles.footer}>
          <View style={styles.statsContainer}>
            <Icon name="fire" size={16} color={UI_CONFIG.COLORS.WARNING} />
            <Animated.Text style={[styles.streakText, { color: secondaryTextColor }]}>
              {habit.streakCount} day streak
            </Animated.Text>
          </View>
          
          <View style={styles.statsContainer}>
            <Icon name="star" size={16} color={UI_CONFIG.COLORS.WARNING} />
            <Animated.Text style={[styles.xpText, { color: secondaryTextColor }]}>
              +{habit.baseXp} XP
            </Animated.Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: UI_CONFIG.SPACING.MD,
    marginVertical: UI_CONFIG.SPACING.SM,
    borderRadius: UI_CONFIG.BORDER_RADIUS.LG,
    overflow: 'hidden',
  },
  content: {
    padding: UI_CONFIG.SPACING.MD,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: UI_CONFIG.SPACING.MD,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: UI_CONFIG.BORDER_RADIUS.FULL,
    backgroundColor: UI_CONFIG.COLORS.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: UI_CONFIG.SPACING.MD,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.LG,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    marginBottom: UI_CONFIG.SPACING.XS,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: UI_CONFIG.SPACING.SM,
  },
  category: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
  },
  difficultyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: UI_CONFIG.SPACING.XS,
    backgroundColor: UI_CONFIG.COLORS.BACKGROUND,
    borderRadius: UI_CONFIG.BORDER_RADIUS.SM,
    paddingHorizontal: UI_CONFIG.SPACING.XS,
    paddingVertical: UI_CONFIG.SPACING.XS / 2,
  },
  difficultyDot: {
    width: 6,
    height: 6,
    borderRadius: UI_CONFIG.BORDER_RADIUS.FULL,
  },
  difficultyText: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.XS,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
  },
  completeButton: {
    marginLeft: UI_CONFIG.SPACING.SM,
    padding: UI_CONFIG.SPACING.XS,
  },
  completeButtonCompleted: {
    opacity: 0.8,
  },
  progressSection: {
    marginBottom: UI_CONFIG.SPACING.MD,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: UI_CONFIG.SPACING.SM,
  },
  progressLabel: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
  },
  progressValue: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.MEDIUM,
    color: UI_CONFIG.COLORS.TEXT_PRIMARY,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: UI_CONFIG.SPACING.XS,
  },
  streakText: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
  },
  xpText: {
    fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
    fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    color: UI_CONFIG.COLORS.TEXT_SECONDARY,
  },
});