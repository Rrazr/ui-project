import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding2'>;

export function Onboarding2Screen({ navigation }: Props) {
  const { user, setRole } = useAppState();

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <View style={styles.topSection}>
          <OnboardingDots step={2} />
          <Text style={styles.heading}>Your Status</Text>
        </View>

        <View style={styles.choices}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setRole('employer')}
            style={[
              styles.statusBtn,
              user.role === 'employer' && styles.statusBtnSelected,
            ]}
          >
            <Text style={styles.statusText}>Employer</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setRole('employee')}
            style={[
              styles.statusBtn,
              user.role === 'employee' && styles.statusBtnSelected,
            ]}
          >
            <Text style={styles.statusText}>Employee</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.navRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          <PrimaryButton
            label="Next "
            onPress={() => navigation.navigate('Onboarding3')}
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 36,
    paddingTop: 14,
    paddingBottom: 32,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topSection: {
    alignItems: 'center',
    gap: 44,
  },
  heading: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  choices: {
    width: '100%',
    maxWidth: 260,
    gap: 32,
    marginBottom: 90,
  },
  statusBtn: {
    backgroundColor: theme.colors.background,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBtnSelected: {
    backgroundColor: theme.colors.primary,
  },
  statusText: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  navRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
