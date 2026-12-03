import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { user, updateUser } = useAppState();
  const [email, setEmail] = useState(user.email || '');
  const [password, setPassword] = useState(user.password || '');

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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <Text style={styles.appTitle}>APP</Text>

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

        <PrimaryButton label="Login" onPress={handleLogin} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don’t have an account?</Text>
          <PrimaryButton
            label="Create an account"
            onPress={() => navigation.navigate('Onboarding1')}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 36,
    paddingTop: 48,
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
