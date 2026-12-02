import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding4'>;

export function Onboarding4Screen({ navigation }: Props) {
  const { user, updateUser } = useAppState();
  const [bio, setBio] = useState(user.bio || '');

  const handleFinish = () => {
    updateUser({
      bio: bio.trim() || user.bio,
    });
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <OnboardingDots step={4} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Your Public Page</Text>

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
            value={bio}
            onChangeText={setBio}
          />
        </ScrollView>

        <View style={styles.navRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          <PrimaryButton label="Next" onPress={handleFinish} />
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
    gap: 20,
    paddingBottom: 24,
  },
  heading: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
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
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
});
