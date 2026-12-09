import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { PrimaryButton } from '../components/PrimaryButton';
import { ONBOARDING_SKILLS } from '../mockData';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding3'>;

const PREFERENCES = ['Full Time', 'Part Time', 'Daddy Issues'];
const EMPLOYER_PREFERENCES = Array.from(
  new Set([...PREFERENCES, ...ONBOARDING_SKILLS])
);

export function Onboarding3Screen({ navigation }: Props) {
  const { user, togglePreference, toggleSkill } = useAppState();
  const isEmployer = user.role === 'employer';
  const preferenceItems = isEmployer ? EMPLOYER_PREFERENCES : PREFERENCES;

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <OnboardingDots step={3} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Your Preferences</Text>
          <View
            style={[
              styles.chipGrid,
              isEmployer && styles.employerGridOffset,
            ]}
          >
            {preferenceItems.map((pref) => {
              const selected = user.preferences.includes(pref);
              return (
                <TouchableOpacity
                  key={pref}
                  onPress={() => togglePreference(pref)}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={styles.chipText}>{pref}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {!isEmployer ? (
            <>
              <Text style={[styles.sectionTitle, styles.skillsHeader]}>
                Your Skills
              </Text>
              <View style={styles.chipGrid}>
                {ONBOARDING_SKILLS.map((skill) => {
                  const selected = user.skills.includes(skill);
                  return (
                    <TouchableOpacity
                      key={skill}
                      onPress={() => toggleSkill(skill)}
                      style={[styles.chip, selected && styles.chipSelected]}
                    >
                      <Text style={styles.chipText}>{skill}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          ) : null}
        </ScrollView>

        <View style={styles.navRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          <PrimaryButton
            label="Next"
            onPress={() => navigation.navigate('Onboarding4')}
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 14,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  scrollContent: {
    paddingTop: 32,
    gap: 24,
    paddingBottom: 24,
  },
  employerGridOffset: {
    marginTop: 50,
  },
  sectionTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  skillsHeader: {
    marginTop: 28,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  chip: {
    width: '47%',
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: theme.colors.primary,
  },
  chipText: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
});
