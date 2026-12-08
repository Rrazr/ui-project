import React from 'react';
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { theme } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;

export interface DeckCardData {
  id: string;
  title: string;
  subtitle: string;
  bio: string;
  skills: string[];
  badge: string;
  meta: string;
  avatarEmoji: string;
  avatarImage?: ImageSourcePropType;
  mainImage?: ImageSourcePropType;
  accentColor: string;
}

interface SwipeCardProps {
  card: DeckCardData;
  isTop: boolean;
  onSwipe: (card: DeckCardData, direction: 'left' | 'right') => void;
  onPressHeader: (card: DeckCardData) => void;
}

function SwipeCard({ card, isTop, onSwipe, onPressHeader }: SwipeCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const headerVisible = useSharedValue(1);

  const toggleHeader = () => {
    headerVisible.value = withTiming(headerVisible.value === 1 ? 0 : 1, {
      duration: 220,
    });
  };

  const completeSwipe = (direction: 'left' | 'right') => {
    onSwipe(card, direction);
  };

  const panGesture = Gesture.Pan()
    .enabled(isTop)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.35;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction = event.translationX > 0 ? 'right' : 'left';
        const targetX =
          direction === 'right' ? SCREEN_WIDTH * 1.35 : -SCREEN_WIDTH * 1.35;
        translateX.value = withTiming(targetX, { duration: 220 }, (finished) => {
          if (finished) {
            runOnJS(completeSwipe)(direction);
          }
        });
      } else {
        translateX.value = withSpring(0, { damping: 15, stiffness: 140 });
        translateY.value = withSpring(0, { damping: 15, stiffness: 140 });
      }
    });

  const cardAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-10, 0, 10]
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const likeStampStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [20, SWIPE_THRESHOLD], [0, 1], 'clamp'),
  }));

  const nopeStampStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD, -20], [1, 0], 'clamp'),
  }));

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(headerVisible.value, [0, 1], [-140, 0]) },
    ],
    opacity: headerVisible.value,
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          styles.card,
          { backgroundColor: card.accentColor },
          cardAnimatedStyle,
        ]}
      >
        <Pressable onPress={toggleHeader} style={styles.bgPressable}>
          {card.mainImage ? (
            <Image
              source={card.mainImage}
              style={styles.cardBgImage}
              resizeMode="cover"
            />
          ) : null}
        </Pressable>
        <Animated.View style={[styles.profileHeaderWrap, headerAnimatedStyle]}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => onPressHeader(card)}
            style={styles.profileHeader}
          >
            {card.avatarImage ? (
              <Image
                source={card.avatarImage}
                style={styles.avatarCircle}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.avatarCircle} />
            )}
            <View style={styles.headerTextCol}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {card.title}
              </Text>
              <Text style={styles.cardSubtitle} numberOfLines={1}>
                {card.subtitle}
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <View pointerEvents="none" style={styles.stampOverlay}>
          <Animated.View style={[styles.stamp, styles.likeStamp, likeStampStyle]}>
            <Text style={[styles.stampText, { color: '#4CAF50' }]}>MATCH</Text>
          </Animated.View>
        </View>
        <View pointerEvents="none" style={styles.stampOverlay}>
          <Animated.View style={[styles.stamp, styles.nopeStamp, nopeStampStyle]}>
            <Text style={[styles.stampText, { color: theme.colors.primary }]}>
              PASS
            </Text>
          </Animated.View>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

interface SwipeDeckProps {
  cards: DeckCardData[];
  emptyTitle: string;
  emptySubtitle: string;
  onSwipe: (card: DeckCardData, direction: 'left' | 'right') => void;
  onPressHeader: (card: DeckCardData) => void;
  onReset: () => void;
}

export function SwipeDeck({
  cards,
  emptyTitle,
  emptySubtitle,
  onSwipe,
  onPressHeader,
  onReset,
}: SwipeDeckProps) {
  const currentCard = cards[0];

  if (!currentCard) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyTitle}>{emptyTitle}</Text>
        <Text style={styles.emptySubtitle}>{emptySubtitle}</Text>
        <TouchableOpacity style={styles.resetButton} onPress={onReset}>
          <Text style={styles.resetText}>Reload Deck</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const visibleCards = cards.slice(0, 3).reverse();

  return (
    <View style={styles.deckWrapper}>
      <View style={styles.cardStack}>
        {visibleCards.map((card) => (
          <SwipeCard
            key={card.id}
            card={card}
            isTop={card.id === currentCard.id}
            onSwipe={onSwipe}
            onPressHeader={onPressHeader}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  deckWrapper: {
    flex: 1,
    paddingBottom: 92,
  },
  cardStack: {
    flex: 1,
    width: '100%',
    position: 'relative',
  },
  card: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
  },
  bgPressable: {
    position: 'absolute',
    inset: 0,
  },
  profileHeaderWrap: {
    width: '100%',
  },
  cardBgImage: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
  },
  profileHeader: {
    height: 124,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceOverlay,
    paddingHorizontal: 17,
    gap: 22,
  },
  avatarCircle: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: '#E5E5E5',
  },
  headerTextCol: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  cardTitle: {
    fontSize: theme.typography.xxl,
    color: theme.colors.textPrimary,
    fontWeight: '400',
  },
  cardSubtitle: {
    fontSize: theme.typography.lg,
    color: theme.colors.textPrimary,
    fontWeight: '400',
  },
  stampOverlay: {
    position: 'absolute',
    inset: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  stamp: {
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderWidth: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  likeStamp: {
    borderColor: '#4CAF50',
    transform: [{ translateX: -50 }, { rotate: '-15deg' }],
  },
  nopeStamp: {
    borderColor: theme.colors.primary,
    transform: [{ translateX: 50 }, { rotate: '15deg' }],
  },
  stampText: {
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: 4,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 96,
    gap: 12,
  },
  emptyTitle: {
    fontSize: theme.typography.xl,
    color: theme.colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: theme.typography.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: 8,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: theme.radius.button,
  },
  resetText: {
    color: theme.colors.textOnPrimary,
    fontSize: theme.typography.lg,
    fontWeight: '600',
  },
});
