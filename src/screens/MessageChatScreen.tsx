import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { PrimaryButton } from '../components/PrimaryButton';
import { guardKeyboardPress } from '../utils/keyboardGuard';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'MessageChat'>;

export function MessageChatScreen({ navigation, route }: Props) {
  const { threadId } = route.params;
  const { threads, sendMessage } = useAppState();
  const [draft, setDraft] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, () => setKeyboardOpen(true));
    const hideSub = Keyboard.addListener(hideEvent, () =>
      setKeyboardOpen(false)
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const thread = threads.find((t) => t.id === threadId);

  if (!thread) {
    return (
      <ScreenBackground>
        <View style={styles.topRow}>
          <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
        </View>
        <View style={styles.missing}>
          <Text style={styles.missingText}>Conversation not found.</Text>
        </View>
      </ScreenBackground>
    );
  }

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(thread.id, draft);
    setDraft('');
  };

  return (
    <ScreenBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={insets.top}
        style={styles.flex}
      >
        <View style={styles.headerBlock}>
          <View style={styles.topRow}>
            <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={guardKeyboardPress(() =>
              navigation.navigate('ProfileView', {
                profile: {
                  id: thread.participantId,
                  name: thread.participantName,
                  catchphrase: thread.participantTagline,
                  bio: thread.lastMessage,
                  avatarEmoji: thread.avatarEmoji,
                  avatarImage: thread.avatarImage,
                },
              })
            )}
            style={styles.centerProfile}
          >
            {thread.avatarImage ? (
              <Image
                source={thread.avatarImage}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            ) : (
              <CheckerPlaceholder size={78} circle />
            )}
            <Text style={styles.name} numberOfLines={1}>
              {thread.participantName}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={thread.messages}
          keyExtractor={(item) => item.id}
          style={styles.flex}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                item.sender === 'me' ? styles.bubbleMe : styles.bubbleThem,
              ]}
            >
              <Text style={styles.bubbleText}>{item.text}</Text>
            </View>
          )}
        />

        <View
          style={[
            styles.inputBar,
            { paddingBottom: keyboardOpen ? 20 : Math.max(insets.bottom, 16) },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={guardKeyboardPress(handleSend)}
            style={styles.plusBtn}
          >
            <Ionicons name="add" size={30} color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Type in box..."
            placeholderTextColor={theme.colors.textSecondary}
            style={styles.input}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  headerBlock: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
  },
  topRow: {
    alignItems: 'flex-start',
  },
  centerProfile: {
    alignSelf: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  avatarImg: {
    width: 78,
    height: 78,
    borderRadius: 39,
  },
  name: {
    fontSize: theme.typography.xxl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  messagesList: {
    padding: 18,
    gap: 10,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: theme.radius.card,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.primary,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  bubbleText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.md,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 16,
    gap: 14,
  },
  plusBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.iconButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.input,
    height: 48,
    paddingHorizontal: 16,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missingText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.lg,
  },
});
