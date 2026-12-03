import React, { useRef, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { ProfilePictureModal } from '../components/ProfilePictureModal';
import { PROFILE_AVATAR_OPTIONS } from '../mockData';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

const PROFILE_SKILLS = ['Telekinesis', 'Teleportation'];

export function PersonalProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, updateUser } = useAppState();
  const [pickerTarget, setPickerTarget] = useState<'profile' | 'bio' | null>(
    null
  );
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const selectedAvatar = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === user.avatarId
  );
  const selectedBioPicture = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === user.bioPictureId
  );

  return (
    <ScreenBackground>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Settings')}
            style={styles.settingsBtn}
          >
            <Ionicons name="settings" size={28} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
        >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setPickerTarget('profile')}
          style={styles.pictureRow}
        >
          {selectedAvatar ? (
            <Image
              source={selectedAvatar.image}
              style={styles.avatarPreview}
              resizeMode="cover"
            />
          ) : (
            <CheckerPlaceholder size={100} circle />
          )}
          <Text style={styles.pictureLabel}>Change Profile Picture</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setPickerTarget('bio')}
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
          <Text style={styles.pictureLabel}>Change Bio Picture</Text>
        </TouchableOpacity>

        <LabeledInput
          placeholder="Bio"
          multiline
          value={user.bio}
          onChangeText={(bio) => updateUser({ bio })}
          onFocus={() => {
            setTimeout(() => scrollRef.current?.scrollTo({ y: 210, animated: true }), 120);
          }}
          onContentSizeChange={() => {
            scrollRef.current?.scrollTo({ y: 210, animated: false });
          }}
        />

        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsGrid}>
          {(user.skills.length > 0 ? user.skills : PROFILE_SKILLS).map((skill) => {
            const selected = user.skills.includes(skill);
            return (
              <View
                key={skill}
                style={[styles.skillChip, selected && styles.skillChipSelected]}
              >
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            );
          })}
        </View>
        </ScrollView>
        </KeyboardAvoidingView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerSpacer: {
    width: 48,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  settingsBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.iconButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 115,
    gap: 20,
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
    borderWidth: 1,
    borderColor: '#565656',
  },
  pictureLabel: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: theme.typography.lg,
    fontWeight: '400',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginTop: 28,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  skillChip: {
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
  skillChipSelected: {
    backgroundColor: theme.colors.primary,
  },
  skillText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.lg,
  },
});
