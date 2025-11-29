import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { AppDispatch } from '../../redux/store';
import { selectUser } from '../../redux/slices/userSlice';
import { selectUserProgress, selectProgressLoading } from '../../redux/slices/progressSlice';
import { selectAvatar } from '../../redux/slices/avatarSlice';
import { selectBalance } from '../../redux/slices/economySlice';
import { selectHabits, listenToHabits, selectHabitsInitialized } from '../../redux/slices/habitsSlice';
import { fetchAvatarData } from '../../redux/slices/avatarSlice';
import { fetchBalance } from '../../redux/slices/economySlice';
import { ProgressBar } from '../../components/common/ProgressBar';
import { HabitCard } from '../../components/habits/HabitCard';
import { UI_CONFIG } from '../../config/constants';
import { MainStackNavigationProp } from '../../navigation/types';
import Animated, { FadeIn } from 'react-native-reanimated';

const DashboardScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<MainStackNavigationProp>();
  
  const user = useSelector(selectUser);
  const avatar = useSelector(selectAvatar);
  const progress = useSelector(selectUserProgress);
  const economy = useSelector(selectBalance);
  const habits = useSelector(selectHabits);
  const habitsInitialized = useSelector(selectHabitsInitialized);
  const isLoading = useSelector(selectProgressLoading);

  useEffect(() => {
    if (user?.uid) {
      if (!habitsInitialized) {
        dispatch(listenToHabits(user.uid));
      }
      dispatch(fetchAvatarData(user.uid));
      dispatch(fetchBalance(user.uid));
    }
  }, [user, habitsInitialized, dispatch]);

  const upcomingHabits = habits.slice(0, 3);

  if (isLoading || !progress) {
    return <Text>Loading...</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <Animated.View style={styles.header} entering={FadeIn.duration(500)}>
        <View style={styles.avatarContainer}>
          {/* Placeholder for an actual avatar image */}
          <View style={styles.avatar} />
          <View>
            <Text style={styles.levelText}>Level {progress.level}</Text>
            <Text style={styles.xpText}>{progress.totalXp} XP</Text>
          </View>
        </View>
        <View style={styles.statsContainer}>
            <Text style={styles.statText}>Gold: {economy?.gold ?? 0}</Text>
            <Text style={styles.statText}>TT: {economy?.timeTokens ?? 0}</Text>
        </View>
      </Animated.View>

      <Animated.View style={styles.progressSection} entering={FadeIn.delay(200)}>
        <Text style={styles.progressLabel}>Progress to Next Level</Text>
        <ProgressBar progress={progress.progress} height={20} />
      </Animated.View>

      <Animated.View style={styles.habitsSection} entering={FadeIn.delay(400)}>
        <Text style={styles.sectionTitle}>Your Next Habits</Text>
        {upcomingHabits.length > 0 ? (
          upcomingHabits.map(habit => (
            <HabitCard key={habit.id} habit={habit} mode="compact" />
          ))
        ) : (
          <Text style={styles.noHabitsText}>No habits yet. Create one!</Text>
        )}
        <TouchableOpacity onPress={() => navigation.navigate('Habits')}>
          <Text style={styles.cta}>Go to Habits</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Streak history would go here */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: UI_CONFIG.COLORS.BACKGROUND,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: UI_CONFIG.SPACING.LG,
        backgroundColor: UI_CONFIG.COLORS.SURFACE,
    },
    avatarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: UI_CONFIG.COLORS.PRIMARY,
        marginRight: UI_CONFIG.SPACING.MD,
    },
    levelText: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.LG,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD,
        color: UI_CONFIG.COLORS.TEXT_PRIMARY,
    },
    xpText: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.SM,
        color: UI_CONFIG.COLORS.TEXT_SECONDARY,
    },
    statsContainer: {
        alignItems: 'flex-end',
    },
    statText: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.MD,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.SEMIBOLD,
    },
    progressSection: {
        padding: UI_CONFIG.SPACING.LG,
    },
    progressLabel: {
        marginBottom: UI_CONFIG.SPACING.SM,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.SEMIBOLD,
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.MD,
    },
    habitsSection: {
        padding: UI_CONFIG.SPACING.LG,
    },
    sectionTitle: {
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.LG,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD,
        marginBottom: UI_CONFIG.SPACING.MD,
    },
    noHabitsText: {
        textAlign: 'center',
        padding: UI_CONFIG.SPACING.LG,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.REGULAR,
    },
    cta: {
        textAlign: 'center',
        color: UI_CONFIG.COLORS.PRIMARY,
        marginTop: UI_CONFIG.SPACING.MD,
        fontSize: UI_CONFIG.TYPOGRAPHY.FONT_SIZES.MD,
        fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD,
    },
});

export default DashboardScreen;
