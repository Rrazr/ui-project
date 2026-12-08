import React, { useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProfilePictureModal } from '../components/ProfilePictureModal';
import { useKeyboardClearance } from '../hooks/useKeyboardClearance';
import { guardKeyboardPress } from '../utils/keyboardGuard';
import { PROFILE_AVATAR_OPTIONS } from '../mockData';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateJobListing'>;

export function CreateJobListingScreen({ navigation }: Props) {
  const { addJobListing } = useAppState();
  const [title, setTitle] = useState('');
  const [jobType, setJobType] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);
  const { scrollRef, onScroll, ensureClearance } = useKeyboardClearance();
  const titleRef = useRef<React.ComponentRef<typeof View>>(null);
  const typeRef = useRef<React.ComponentRef<typeof View>>(null);
  const descRef = useRef<React.ComponentRef<typeof View>>(null);
  const reqRef = useRef<React.ComponentRef<typeof View>>(null);

  const selectedImage = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === selectedImageId
  );

  const handleSubmit = () => {
    if (!title.trim()) return;
    addJobListing({
      title: title.trim(),
      jobType: jobType.trim() || 'Full Time',
      description: description.trim() || 'Standard villainy duties apply.',
      requirements: requirements.trim() || 'No snitching.',
      pay: 'Competitive Evil Wage',
      hazardLevel: 'Moderate',
      skills: [jobType.trim() || 'Full Time'],
    });
    navigation.navigate('MainTabs', { screen: 'HomePage' });
  };

  return (
    <ScreenBackground>
      <View style={styles.topBar}>
        <PrimaryButton label="Cancel" onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={guardKeyboardPress(() => setPickerVisible(true))}
          style={styles.pictureRow}
        >
          {selectedImage ? (
            <Image
              source={selectedImage.image}
              style={styles.picturePreview}
              resizeMode="cover"
            />
          ) : (
            <CheckerPlaceholder size={100} />
          )}
          <Text style={styles.pictureLabel}>Select Job Picture</Text>
        </TouchableOpacity>

        <View ref={titleRef} collapsable={false}>
          <LabeledInput
            placeholder="Job name"
            value={title}
            onChangeText={setTitle}
            onFocus={() => ensureClearance(titleRef)}
          />
        </View>
        <View ref={typeRef} collapsable={false}>
          <LabeledInput
            placeholder="Job type"
            value={jobType}
            onChangeText={setJobType}
            onFocus={() => ensureClearance(typeRef)}
          />
        </View>
        <View ref={descRef} collapsable={false}>
          <LabeledInput
            placeholder="Job description"
            multiline
            value={description}
            onChangeText={setDescription}
            onFocus={() => ensureClearance(descRef)}
          />
        </View>
        <View ref={reqRef} collapsable={false}>
          <LabeledInput
            placeholder="Job requirements"
            multiline
            value={requirements}
            onChangeText={setRequirements}
            onFocus={() => ensureClearance(reqRef)}
          />
        </View>

        <PrimaryButton
          label="Submit Job"
          onPress={handleSubmit}
          disabled={!title.trim()}
          style={styles.submitBtn}
        />
      </ScrollView>

      <ProfilePictureModal
        visible={pickerVisible}
        title="Select Job Picture"
        selectedId={selectedImageId}
        onSelect={setSelectedImageId}
        onClose={() => setPickerVisible(false)}
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 8,
    alignItems: 'flex-start',
  },
  scrollContent: {
    paddingHorizontal: 36,
    paddingTop: 12,
    paddingBottom: 40,
    gap: 20,
  },
  pictureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  picturePreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#565656',
  },
  pictureLabel: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
  },
  submitBtn: {
    marginTop: 8,
    width: '100%',
  },
});
