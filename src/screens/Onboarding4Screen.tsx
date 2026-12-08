import React, { useRef, useState } from 'react';
import {
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { OnboardingDots } from '../components/OnboardingDots';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProfilePictureModal } from '../components/ProfilePictureModal';
import { guardKeyboardPress } from '../utils/keyboardGuard';
import { PROFILE_AVATAR_OPTIONS } from '../mockData';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding4'>;

export function Onboarding4Screen({ navigation }: Props) {
  const { user, userAvatarImage, updateUser, startTutorial } = useAppState();
  const [bio, setBio] = useState(user.bio || '');
  const [pickerTarget, setPickerTarget] = useState<'profile' | 'bio' | null>(
    null
  );
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const selectedBioPicture = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === user.bioPictureId
  );

  const handleFinish = () => {
    updateUser({
      bio: bio.trim() || user.bio,
    });
    startTutorial();
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  return (
    <ScreenBackground>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
        <OnboardingDots step={4} />

        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heading}>Your Public Page</Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={guardKeyboardPress(() => setPickerTarget('profile'))}
            style={styles.pictureRow}
          >
            {userAvatarImage ? (
              <Image
                source={userAvatarImage}
                style={styles.avatarPreview}
                resizeMode="cover"
              />
            ) : (
              <CheckerPlaceholder size={100} circle />
            )}
            <Text style={styles.pictureLabel}>Select Profile Picture</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={guardKeyboardPress(() => setPickerTarget('bio'))}
            style={styles.pictureRow}
          >
            {selectedBioPicture ? (
              <Image
                source={selectedBioPicture.image}
                style={styles.bioPreview}
                resizeMode="cover"
              />
            ) : (
              <CheckerPlaceholder size={100} />
            )}
            <Text style={styles.pictureLabel}>Select Bio Picture</Text>
          </TouchableOpacity>

          <LabeledInput
            placeholder="Bio"
            multiline
            value={bio}
            onChangeText={setBio}
            onFocus={() => {
              setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
            }}
            onContentSizeChange={() => {
              scrollRef.current?.scrollToEnd({ animated: false });
            }}
          />
        </ScrollView>

        <View style={styles.navRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          <PrimaryButton label="Next" onPress={handleFinish} />
        </View>
        </View>
      </TouchableWithoutFeedback>

      <ProfilePictureModal
        visible={pickerTarget !== null}
        title={
          pickerTarget === 'bio'
            ? 'Select Bio Picture'
            : 'Select Profile Picture'
        }
        selectedId={
          pickerTarget === 'bio' ? user.bioPictureId : user.avatarId
        }
        onSelect={(id) => {
          if (pickerTarget === 'bio') {
            updateUser({ bioPictureId: id });
          } else {
            updateUser({ avatarId: id });
          }
        }}
        onClose={() => setPickerTarget(null)}
      />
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
    paddingBottom: 44,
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
  avatarPreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#565656',
  },
  bioPreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#565656',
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
