import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { selectUser } from '../../redux/slices/userSlice';
import { selectUserProgress } from '../../redux/slices/progressSlice';
import { selectBalance } from '../../redux/slices/economySlice';
import { signOut } from '../../redux/slices/userSlice';
import { achievementsData } from '../../data/achievements';
import { UI_CONFIG } from '../../config/constants';

const ProfileScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const progress = useSelector(selectUserProgress);
  const economy = useSelector(selectBalance);

  const handleLogout = () => {
    dispatch(signOut());
    // The navigation logic to go to the Auth flow should be handled in the root navigator
    // based on the `isAuthenticated` state.
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar} />
        <Text style={styles.userName}>{user?.displayName || 'User Name'}</Text>
        <Text style={styles.userEmail}>{user?.email || 'user@email.com'}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
            <Text style={styles.statValue}>{progress?.level ?? 1}</Text>
            <Text style={styles.statLabel}>Level</Text>
        </View>
        <View style={styles.statBox}>
            <Text style={styles.statValue}>{economy?.gold ?? 0}</Text>
            <Text style={styles.statLabel}>Gold</Text>
        </View>
        <View style={styles.statBox}>
            <Text style={styles.statValue}>{progress?.totalXp ?? 0}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
        </View>
      </View>

      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <FlatList 
            data={achievementsData}
            renderItem={({item}) => (
                <View style={styles.achievementCard}>
                    <Text style={styles.achievementTitle}>{item.title}</Text>
                    <Text style={styles.achievementDescription}>{item.description}</Text>
                </View>
            )}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: UI_CONFIG.COLORS.BACKGROUND },
    profileHeader: {
        alignItems: 'center',
        padding: UI_CONFIG.SPACING.XL,
        backgroundColor: UI_CONFIG.COLORS.SURFACE,
    },
    avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: UI_CONFIG.COLORS.PRIMARY, marginBottom: UI_CONFIG.SPACING.MD },
    userName: { fontSize: 24, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD, color: UI_CONFIG.COLORS.TEXT_PRIMARY },
    userEmail: { fontSize: 16, color: UI_CONFIG.COLORS.TEXT_SECONDARY },
    statsContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: UI_CONFIG.SPACING.LG, backgroundColor: UI_CONFIG.COLORS.SURFACE, marginTop: UI_CONFIG.SPACING.SM },
    statBox: { alignItems: 'center' },
    statValue: { fontSize: 22, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    statLabel: { fontSize: 14, color: UI_CONFIG.COLORS.TEXT_SECONDARY, marginTop: 4 },
    achievementsSection: { marginTop: UI_CONFIG.SPACING.XL, paddingHorizontal: UI_CONFIG.SPACING.LG },
    sectionTitle: { fontSize: 20, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD, marginBottom: UI_CONFIG.SPACING.MD },
    achievementCard: { backgroundColor: UI_CONFIG.COLORS.SURFACE, padding: 15, borderRadius: 10, width: 150, marginRight: 10 },
    achievementTitle: { fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
    achievementDescription: { fontSize: 12, color: UI_CONFIG.COLORS.TEXT_SECONDARY, marginTop: 5 },
    logoutButton: { margin: UI_CONFIG.SPACING.LG, backgroundColor: UI_CONFIG.COLORS.ERROR, padding: 15, borderRadius: 10, alignItems: 'center' },
    logoutButtonText: { color: '#FFF', fontSize: 16, fontFamily: UI_CONFIG.TYPOGRAPHY.FONT_FAMILY.BOLD },
});

export default ProfileScreen;
