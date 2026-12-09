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

type Props = NativeStackScreenProps<RootStackParamList, 'CreatePost'>;

export function CreatePostScreen({ navigation }: Props) {
  const { addPost, user } = useAppState();
  const [content, setContent] = useState('');
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);
  const { scrollRef, onScroll, ensureClearance } = useKeyboardClearance();
  const postInputRef = useRef<React.ComponentRef<typeof View>>(null);

  const selectedImage = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === selectedImageId
  );

  const handlePost = () => {
    if (!content.trim()) return;
    addPost(content, selectedImage?.image);
    navigation.navigate('MainTabs', { screen: 'HomePage' });
  };

  return (
    <ScreenBackground>
      <View style={styles.topBar}>
        <PrimaryButton
          label={user.role === 'employer' ? 'Back' : 'Cancel'}
          onPress={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.body}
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
          style={styles.photoRow}
        >
          {selectedImage ? (
            <Image
              source={selectedImage.image}
              style={styles.photoPreview}
              resizeMode="cover"
            />
          ) : (
            <CheckerPlaceholder size={100} />
          )}
          <Text style={styles.photoText}>Photo (Optional)</Text>
        </TouchableOpacity>

        <View ref={postInputRef} collapsable={false}>
          <LabeledInput
            placeholder="What do you want to say..."
            multiline
            value={content}
            onChangeText={setContent}
            onFocus={() => ensureClearance(postInputRef)}
            onContentSizeChange={() => ensureClearance(postInputRef)}
          />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label="Post"
          onPress={handlePost}
          disabled={!content.trim()}
          style={styles.submitBtn}
        />
      </View>

      <ProfilePictureModal
        visible={pickerVisible}
        title="Photo (Optional)"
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
    alignItems: 'flex-start',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 36,
    gap: 28,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  photoPreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#565656',
  },
  photoText: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
  },
  bottomBar: {
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  submitBtn: {
    width: '100%',
  },
});
