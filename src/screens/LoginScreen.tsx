import React, { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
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
          <View style={styles.brandLockup}>
            <View style={styles.brandWordRow}>
              <Text style={styles.brandTitle}>VILL</Text>
              <Text style={[styles.brandTitle, styles.brandTitleAccent]}>IFY</Text>
            </View>
            <View style={styles.brandDividerRow}>
              <View style={styles.brandLine} />
              <Ionicons name="skull" size={13} color={theme.colors.primary} />
              <View style={styles.brandLine} />
            </View>
            <Text style={styles.brandTagline}>SYNDICATE RECRUITMENT</Text>
          </View>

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
    paddingTop: 38,
    paddingBottom: 36,
    gap: 42,
  },
  brandLockup: {
    alignItems: 'center',
    gap: 6,
  },
  brandWordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 6,
    color: theme.colors.textPrimary,
    textShadowColor: 'rgba(178, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  brandTitleAccent: {
    color: theme.colors.primary,
    textShadowColor: 'rgba(255, 255, 255, 0.25)',
    textShadowRadius: 8,
  },
  brandDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: 170,
  },
  brandLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: theme.colors.primary,
    opacity: 0.85,
  },
  brandTagline: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3.2,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  form: {
    width: '100%',
    maxWidth: 303,
    gap: 16,
    marginTop: 48,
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
