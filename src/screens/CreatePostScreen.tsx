import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { LabeledInput } from '../components/LabeledInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreatePost'>;

export function CreatePostScreen({ navigation }: Props) {
  const { addPost, user } = useAppState();
  const [content, setContent] = useState('');

  const handlePost = () => {
    if (!content.trim()) return;
    addPost(content);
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

      <View style={styles.body}>
        <TouchableOpacity activeOpacity={0.8} style={styles.photoRow}>
          <CheckerPlaceholder size={100} />
          <Text style={styles.photoText}>Photo (Optional)</Text>
        </TouchableOpacity>

        <LabeledInput
          placeholder="What do you want to say..."
          value={content}
          onChangeText={setContent}
        />
      </View>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label="Post"
          onPress={handlePost}
          disabled={!content.trim()}
          style={styles.submitBtn}
        />
      </View>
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
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 64,
    gap: 28,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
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
