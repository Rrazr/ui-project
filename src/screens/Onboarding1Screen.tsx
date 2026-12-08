import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useKeyboardClearance } from '../hooks/useKeyboardClearance';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding1'>;

export function Onboarding1Screen({ navigation }: Props) {
  const { user, updateUser } = useAppState();
  const [email, setEmail] = useState(user.email || '');
  const [username, setUsername] = useState(user.name || '');
  const [password, setPassword] = useState(user.password || '');
  const { scrollRef, onScroll, ensureClearance } = useKeyboardClearance();
  const usernameRef = useRef<React.ComponentRef<typeof View>>(null);
  const emailRef = useRef<React.ComponentRef<typeof View>>(null);
  const passwordRef = useRef<React.ComponentRef<typeof View>>(null);

  const handleNext = () => {
    updateUser({
      email: email.trim() || user.email,
      name: username.trim() || user.name,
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

        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.form}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
        >
          <View ref={usernameRef} collapsable={false}>
            <LabeledInput
              label="Username"
              iconName="person-outline"
              placeholder="Enter your username"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
              onFocus={() => ensureClearance(usernameRef)}
            />
          </View>
          <View ref={emailRef} collapsable={false} style={styles.emailSpacing}>
            <LabeledInput
              label="Email"
              iconName="person-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              onFocus={() => ensureClearance(emailRef)}
            />
          </View>
          <View ref={passwordRef} collapsable={false}>
            <LabeledInput
              label="Password"
              iconName="person-outline"
              placeholder="Enter your password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              onFocus={() => ensureClearance(passwordRef)}
            />
          </View>
        </ScrollView>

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
    gap: 32,
  },
  heading: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  scroll: {
    flex: 1,
    width: '100%',
    maxWidth: 303,
  },
  form: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    gap: 16,
    paddingBottom: 130,
  },
  emailSpacing: {
    marginTop: 40,
  },
  navRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
