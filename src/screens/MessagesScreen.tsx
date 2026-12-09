import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

export function MessagesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { threads } = useAppState();

  return (
    <ScreenBackground>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
      </View>

      <FlatList
        data={threads}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('MessageChat', { threadId: item.id })
            }
            style={styles.row}
          >
            {item.avatarImage ? (
              <Image
                source={item.avatarImage}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            ) : (
              <CheckerPlaceholder size={56} circle />
            )}
            <View style={styles.textCol}>
              <Text style={styles.name} numberOfLines={1}>
                {item.participantName}
              </Text>
              <Text style={styles.preview} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
            <Text style={styles.time}>{item.timeAgo}</Text>
          </TouchableOpacity>
        )}
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: theme.typography.xxl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 110,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 18,
  },
  avatarImg: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  textCol: {
    flex: 1,
    gap: 6,
  },
  name: {
    fontSize: theme.typography.lg,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  preview: {
    fontSize: theme.typography.md,
    color: theme.colors.textPrimary,
  },
  time: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    minWidth: 68,
  },
});
