import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

const PROFILE_SKILLS = ['Telekinesis', 'Teleportation'];

export function PersonalProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, updateUser, toggleSkill } = useAppState();

  return (
    <ScreenBackground>
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Settings')}
          style={styles.settingsBtn}
        >
          <Ionicons name="settings" size={28} color={theme.colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity activeOpacity={0.8} style={styles.pictureRow}>
          <CheckerPlaceholder size={100} circle />
          <Text style={styles.pictureLabel}>Select Profile Picture</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} style={styles.pictureRow}>
          <CheckerPlaceholder size={100} />
          <Text style={styles.pictureLabel}>Select Bio Picture</Text>
        </TouchableOpacity>

        <LabeledInput
          placeholder="Bio"
          value={user.bio}
          onChangeText={(bio) => updateUser({ bio })}
        />

        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsGrid}>
          {PROFILE_SKILLS.map((skill) => {
            const selected = user.skills.includes(skill);
            return (
              <TouchableOpacity
                key={skill}
                onPress={() => toggleSkill(skill)}
                style={[styles.skillChip, selected && styles.skillChipSelected]}
              >
                <Text style={styles.skillText}>{skill}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerSpacer: {
    width: 48,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  settingsBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.iconButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 115,
    gap: 20,
  },
  pictureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  pictureLabel: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '400',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginTop: 28,
  },
  skillsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },
  skillChip: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    paddingVertical: 12,
    alignItems: 'center',
  },
  skillChipSelected: {
    backgroundColor: theme.colors.primary,
  },
  skillText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.lg,
  },
});
