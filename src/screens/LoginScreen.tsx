import React, { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useKeyboardClearance } from '../hooks/useKeyboardClearance';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { user, updateUser } = useAppState();
  const [email, setEmail] = useState(user.email || '');
  const [password, setPassword] = useState(user.password || '');
  const { scrollRef, onScroll, ensureClearance } = useKeyboardClearance();
  const emailRef = useRef<React.ComponentRef<typeof View>>(null);
  const passwordRef = useRef<React.ComponentRef<typeof View>>(null);

  const handleLogin = () => {
    if (email.trim() || password) {
      updateUser({
        email: email.trim() || user.email,
        password: password || user.password,
      });
    }
    navigation.replace('MainTabs');
  };

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.appTitle}>APP</Text>

          <View style={styles.form}>
            <View ref={emailRef} collapsable={false}>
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
          </View>

          <PrimaryButton label="Login" onPress={handleLogin} />
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don’t have an account?</Text>
          <PrimaryButton
            label="Create an account"
            onPress={() => navigation.navigate('Onboarding1')}
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  scroll: {
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 36,
    paddingTop: 48,
    paddingBottom: 36,
    gap: 56,
  },
  appTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  form: {
    width: '100%',
    maxWidth: 303,
    gap: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    alignItems: 'center',
    gap: 12,
  },
  footerText: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    fontWeight: '500',
  },
});
