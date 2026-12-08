import React, { useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../components/ScreenBackground';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useKeyboardClearance } from '../hooks/useKeyboardClearance';
import { guardKeyboardPress } from '../utils/keyboardGuard';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const { user, updateUser, signOut } = useAppState();
  const [editingUsername, setEditingUsername] = useState(false);
  const [usernameInput, setUsernameInput] = useState(user.name);
  const [editingEmail, setEditingEmail] = useState(false);
  const [emailInput, setEmailInput] = useState(user.email);
  const { scrollRef, onScroll, ensureClearance } = useKeyboardClearance();
  const usernameRef = useRef<React.ComponentRef<typeof View>>(null);
  const emailRef = useRef<React.ComponentRef<typeof View>>(null);

  const handleSaveUsername = () => {
    if (editingUsername && usernameInput.trim()) {
      updateUser({ name: usernameInput.trim() });
    }
    setEditingUsername(!editingUsername);
  };

  const handleSaveEmail = () => {
    if (editingEmail && emailInput.trim()) {
      updateUser({ email: emailInput.trim() });
    }
    setEditingEmail(!editingEmail);
  };

  const handleSignOut = () => {
    signOut();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <ScreenBackground>
      <View style={styles.topBar}>
        <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <View ref={usernameRef} collapsable={false} style={styles.block}>
          <Text style={styles.label}>Username:</Text>
          {editingUsername ? (
            <LabeledInput
              value={usernameInput}
              onChangeText={setUsernameInput}
              autoCapitalize="none"
              onFocus={() => ensureClearance(usernameRef)}
            />
          ) : (
            <Text style={styles.value}>{user.name || 'Not set'}</Text>
          )}
          <PrimaryButton
            label={editingUsername ? 'Save Username' : 'Update Username'}
            onPress={handleSaveUsername}
            style={styles.inlineBtn}
          />
        </View>

        <View ref={emailRef} collapsable={false} style={styles.block}>
          <Text style={styles.label}>Email:</Text>
          {editingEmail ? (
            <LabeledInput
              value={emailInput}
              onChangeText={setEmailInput}
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => ensureClearance(emailRef)}
            />
          ) : (
            <Text style={styles.value}>{user.email || 'ExampleEmail@email.com'}</Text>
          )}
          <PrimaryButton
            label={editingEmail ? 'Save Email' : 'Update Email'}
            onPress={handleSaveEmail}
            style={styles.inlineBtn}
          />
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Password:</Text>
          <Text style={styles.value}>****************</Text>
          <PrimaryButton
            label="Change Password"
            onPress={() =>
              Alert.alert('Password', 'Password reset link sent to your lair.')
            }
            style={styles.inlineBtn}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={guardKeyboardPress(() =>
            updateUser({ darkMode: !user.darkMode })
          )}
          style={styles.checkRow}
        >
          <View
            style={[
              styles.checkbox,
              user.darkMode && styles.checkboxChecked,
            ]}
          >
            {user.darkMode ? (
              <Ionicons name="checkmark" size={20} color="#000000" />
            ) : null}
          </View>
          <Text style={styles.checkLabel}>Dark Mode</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={guardKeyboardPress(() =>
            updateUser({ notifications: !user.notifications })
          )}
          style={styles.checkRow}
        >
          <View
            style={[
              styles.checkbox,
              user.notifications && styles.checkboxChecked,
            ]}
          >
            {user.notifications ? (
              <Ionicons name="checkmark" size={20} color="#000000" />
            ) : null}
          </View>
          <Text style={styles.checkLabel}>Notifications</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label="LOG OUT"
          onPress={handleSignOut}
          style={styles.signOutBtn}
        />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    gap: 44,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  content: {
    paddingHorizontal: 46,
    paddingTop: 28,
    paddingBottom: 40,
    gap: 32,
  },
  block: {
    gap: 8,
    alignItems: 'flex-start',
  },
  label: {
    fontSize: theme.typography.xl,
    color: theme.colors.textPrimary,
  },
  value: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
  inlineBtn: {
    alignSelf: 'flex-start',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: theme.colors.borderLight,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: theme.colors.borderLight,
  },
  checkLabel: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
  },
  bottomBar: {
    paddingHorizontal: 46,
    paddingBottom: 28,
  },
  signOutBtn: {
    width: '100%',
  },
});
