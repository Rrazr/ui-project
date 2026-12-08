import React, { useEffect, useRef } from 'react';
import {
  Image,
  Keyboard,
  LayoutChangeEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';

const BUBBLE_WIDTH = 66;
const BUBBLE_HEIGHT = 54;

export function FloatingTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { userAvatarImage } = useAppState();
  const tabLayouts = useRef<Record<number, { x: number; width: number }>>({});
  const bubbleX = useSharedValue(0);
  const bubbleOpacity = useSharedValue(0);

  const moveBubbleTo = (index: number, animate: boolean) => {
    const layout = tabLayouts.current[index];
    if (!layout) return;
    const targetX = layout.x + layout.width / 2 - BUBBLE_WIDTH / 2;
    if (animate) {
      bubbleX.value = withSpring(targetX, {
        duration: 650,
        dampingRatio: 0.65,
      });
    } else {
      bubbleX.value = targetX;
    }
    bubbleOpacity.value = 1;
  };

  useEffect(() => {
    moveBubbleTo(state.index, true);
  }, [state.index]);

  const bubbleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: bubbleX.value }],
    opacity: bubbleOpacity.value,
  }));

  const handleTabLayout = (index: number) => (e: LayoutChangeEvent) => {
    const { x, width } = e.nativeEvent.layout;
    tabLayouts.current[index] = { x, width };
    if (index === state.index) {
      moveBubbleTo(index, bubbleOpacity.value === 1);
    }
  };

  const renderIcon = (routeName: string, isFocused: boolean) => {
    const color = isFocused ? theme.colors.primary : 'rgba(178, 0, 0, 0.85)';
    switch (routeName) {
      case 'HomePage':
        return (
          <Ionicons
            name={isFocused ? 'home' : 'home-outline'}
            size={32}
            color={color}
          />
        );
      case 'JobMatch':
        return (
          <Ionicons
            name={isFocused ? 'people' : 'people-outline'}
            size={32}
            color={color}
          />
        );
      case 'Messages':
        return (
          <Ionicons
            name={isFocused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline'}
            size={30}
            color={color}
          />
        );
      case 'PersonalProfile':
        return (
          <View
            style={[
              styles.profileRing,
              isFocused && styles.profileRingActive,
            ]}
          >
            {userAvatarImage ? (
              <Image
                source={userAvatarImage}
                style={styles.profileCircle}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.profileCircle} />
            )}
          </View>
        );
      default:
        return (
          <Ionicons
            name={isFocused ? 'ellipse' : 'ellipse-outline'}
            size={28}
            color={color}
          />
        );
    }
  };

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 10) }]}
    >
      <View style={styles.pill}>
        <Animated.View
          pointerEvents="none"
          style={[styles.activeBubble, bubbleStyle]}
        />
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            if (Keyboard.isVisible()) {
              Keyboard.dismiss();
              return;
            }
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
              onLayout={handleTabLayout(index)}
              onPress={onPress}
              activeOpacity={0.75}
              style={styles.tabButton}
            >
              {renderIcon(route.name, isFocused)}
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
    position: 'relative',
  },
  activeBubble: {
    position: 'absolute',
    left: 0,
    width: BUBBLE_WIDTH,
    height: BUBBLE_HEIGHT,
    borderRadius: BUBBLE_HEIGHT / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  tabButton: {
    width: 55,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileRing: {
    padding: 2,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(178, 0, 0, 0.78)',
  },
  profileRingActive: {
    borderWidth: 2.5,
    borderColor: theme.colors.primary,
  },
  profileCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5E5E5',
  },
});
