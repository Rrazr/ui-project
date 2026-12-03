import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PROFILE_AVATAR_OPTIONS } from '../mockData';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';

export function FloatingTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { user } = useAppState();
  const selectedAvatar = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === user.avatarId
  );

  const renderIcon = (routeName: string) => {
    switch (routeName) {
      case 'HomePage':
        return <Ionicons name="home" size={34} color={theme.colors.primary} />;
      case 'JobMatch':
        return <Ionicons name="people" size={34} color={theme.colors.primary} />;
      case 'Messages':
        return (
          <Ionicons
            name="chatbubble-ellipses"
            size={32}
            color={theme.colors.primary}
          />
        );
      case 'PersonalProfile':
        return selectedAvatar ? (
          <Image
            source={selectedAvatar.image}
            style={styles.profileCircle}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.profileCircle} />
        );
      default:
        return <Ionicons name="ellipse" size={28} color={theme.colors.primary} />;
    }
  };

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 10) }]}
    >
      <View style={styles.pill}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              activeOpacity={0.75}
              style={styles.tabButton}
            >
              {renderIcon(route.name)}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  pill: {
    width: '93%',
    maxWidth: 365,
    height: 71,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
  },
  tabButton: {
    width: 55,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E5E5',
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
});
