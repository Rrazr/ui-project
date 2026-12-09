import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBackground } from '../components/ScreenBackground';
import { guardKeyboardPress } from '../utils/keyboardGuard';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList, SocialPost } from '../types';

export function HomePageScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { posts, user, userAvatarImage } = useAppState();
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => {
      const displayName =
        p.authorId === 'me' ? user.name || p.authorName : p.authorName;
      return (
        displayName.toLowerCase().includes(q) ||
        p.authorTagline.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
      );
    });
  }, [posts, query, user.name]);

  const handleCreatePress = () => {
    if (user.role === 'employer') {
      navigation.navigate('CreateChoice');
    } else {
      navigation.navigate('CreatePost');
    }
  };

  const openProfile = (post: SocialPost) => {
    const resolvedAvatar =
      post.authorId === 'me' ? userAvatarImage : post.avatarImage;
    const resolvedName =
      post.authorId === 'me' ? user.name || post.authorName : post.authorName;
    navigation.navigate('ProfileView', {
      profile: {
        id: post.authorId,
        name: resolvedName,
        catchphrase: post.authorTagline,
        bio: post.content,
        avatarEmoji: post.avatarEmoji,
        avatarImage: resolvedAvatar,
      },
    });
  };

  return (
    <ScreenBackground>
      <View style={styles.topRow}>
        <View style={styles.searchBox}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search..."
            placeholderTextColor={theme.colors.textSecondary}
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={guardKeyboardPress(handleCreatePress)}
          style={styles.createButton}
        >
          <Ionicons name="add" size={32} color={theme.colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => {
          const avatarSource =
            item.authorId === 'me' ? userAvatarImage : item.avatarImage;
          const displayName =
            item.authorId === 'me'
              ? user.name || item.authorName
              : item.authorName;
          return (
          <View style={styles.postBlock}>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={guardKeyboardPress(() => openProfile(item))}
              style={styles.postHeader}
            >
              {avatarSource ? (
                <Image source={avatarSource} style={styles.avatarImg} />
              ) : (
                <View style={styles.avatarPlaceholder} />
              )}
              <View style={styles.authorCol}>
                <Text style={styles.authorName}>{displayName}</Text>
                <Text style={styles.authorTagline}>{item.authorTagline}</Text>
              </View>
            </TouchableOpacity>

            {item.postImage ? (
              <Image
                source={item.postImage}
                style={styles.postImage}
                resizeMode="cover"
              />
            ) : null}

            <Text style={styles.postContent}>{item.content}</Text>
          </View>
          );
        }}
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 14,
  },
  searchBox: {
    flex: 1,
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.input,
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    width: '100%',
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
  },
  createButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.iconButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 110,
  },
  postBlock: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingBottom: 14,
    marginBottom: 8,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 14,
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E5E5',
  },
  authorCol: {
    flex: 1,
    gap: 2,
  },
  authorName: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  authorTagline: {
    fontSize: theme.typography.xs,
    color: theme.colors.textMuted,
  },
  postImage: {
    width: '100%',
    height: 390,
    marginBottom: 10,
  },
  postContent: {
    fontSize: theme.typography.md,
    color: theme.colors.textPrimary,
    paddingHorizontal: 16,
    lineHeight: 22,
  },
});
