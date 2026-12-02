import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding1'>;

export function Onboarding1Screen({ navigation }: Props) {
  const { user, updateUser } = useAppState();
  const [email, setEmail] = useState(user.email || '');
  const [password, setPassword] = useState(user.password || '');

  const handleNext = () => {
    updateUser({
      email: email.trim() || user.email,
      password: password || user.password,
    });
    navigation.navigate('Onboarding2');
  };

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <View style={styles.topSection}>
          <OnboardingDots step={1} />
          <Text style={styles.heading}>Your Information</Text>
        </View>

        <View style={styles.form}>
          <LabeledInput
            label="Email"
            iconName="person-outline"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <LabeledInput
            label="Password"
            iconName="person-outline"
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.navRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          <PrimaryButton label="Next" onPress={handleNext} />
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
  form: {
    width: '100%',
    maxWidth: 303,
    gap: 16,
    marginBottom: 80,
  },
  navRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
