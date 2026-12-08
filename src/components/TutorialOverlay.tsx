import React, { useEffect } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useIsFocused, useNavigationState } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../storage/AppStateContext';
import { theme } from '../theme';
import { PrimaryButton } from './PrimaryButton';

interface TutorialStepConfig {
  message: string;
  placement: 'center' | 'top-right' | 'nav-2' | 'nav-3' | 'nav-4';
  nextStep?: number;
  buttonLabel: string;
  showCounter: boolean;
}

const TUTORIAL_STEPS: Record<number, TutorialStepConfig> = {
  1: {
    message:
      'This is the home page. This is where you see posts made by the henchmen community.',
    placement: 'center',
    nextStep: 2,
    buttonLabel: 'Next',
    showCounter: true,
  },
  2: {
    message: 'You can create a post or job listing here',
    placement: 'top-right',
    nextStep: 3,
    buttonLabel: 'Next',
    showCounter: true,
  },
  3: {
    message: 'Tap here to scout out potential henchmen',
    placement: 'nav-2',
    nextStep: 4,
    buttonLabel: 'Next',
    showCounter: true,
  },
  4: {
    message: 'Tap here to view messages',
    placement: 'nav-3',
    nextStep: 5,
    buttonLabel: 'Next',
    showCounter: true,
  },
  5: {
    message: 'Tap here to view your profile',
    placement: 'nav-4',
    buttonLabel: 'Got it!',
    showCounter: true,
  },
  6: {
    message:
      'This is where you can match with potential henchmen. Swipe right to match or left to pass.',
    placement: 'center',
    buttonLabel: 'Got it!',
    showCounter: false,
  },
  7: {
    message:
      'Messages is where you can connect with people privately. All chats are end-to-end encrypted.',
    placement: 'center',
    buttonLabel: 'Got it!',
    showCounter: false,
  },
  8: {
    message: 'This is where you can modify your public presence',
    placement: 'center',
    buttonLabel: 'Got it!',
    showCounter: false,
  },
};

const SCREEN_INITIAL_STEP: Record<string, number> = {
  HomePage: 1,
  JobMatch: 6,
  Messages: 7,
  PersonalProfile: 8,
};

export function TutorialOverlay() {
  const {
    userAvatarImage,
    tutorialEnabled,
    tutorialStep,
    setTutorialStep,
    markTutorialScreenSeen,
  } = useAppState();
  const isFocused = useIsFocused();
  const insets = useSafeAreaInsets();

  const activeTabName = useNavigationState((state) => {
    if (!state) return undefined;
    const currentRoute = state.routes[state.index];
    if (currentRoute?.state && 'index' in currentRoute.state) {
      const nested = currentRoute.state as {
        index: number;
        routes: Array<{ name: string }>;
      };
      return nested.routes[nested.index]?.name;
    }
    return currentRoute?.name;
  });

  useEffect(() => {
    if (!tutorialEnabled || !activeTabName) return;
    const initialStep = SCREEN_INITIAL_STEP[activeTabName];
    if (initialStep && markTutorialScreenSeen(activeTabName)) {
      setTutorialStep(initialStep);
    }
  }, [tutorialEnabled, activeTabName, markTutorialScreenSeen, setTutorialStep]);

  if (!isFocused || !tutorialEnabled || tutorialStep < 1 || tutorialStep > 8) {
    return null;
  }

  const current = TUTORIAL_STEPS[tutorialStep];

  const handleNext = () => {
    if (current.nextStep) {
      setTutorialStep(current.nextStep);
    } else {
      setTutorialStep(0);
    }
  };

  const screenWidth = Dimensions.get('window').width;
  const pillWidth = Math.min(screenWidth * 0.93, 365);
  const pillLeft = (screenWidth - pillWidth) / 2;
  const innerSpan = pillWidth - 44 - 55;
  const tabCenters = [0, 1, 2, 3].map(
    (i) => pillLeft + 22 + 27.5 + (innerSpan * i) / 3
  );

  const getCardContainerStyle = () => {
    if (current.placement === 'top-right') {
      return [
        styles.backdrop,
        styles.topRightAlign,
        { paddingTop: insets.top + 72 },
      ];
    }
    if (
      current.placement === 'nav-2' ||
      current.placement === 'nav-3' ||
      current.placement === 'nav-4'
    ) {
      return [
        styles.backdrop,
        styles.bottomAlign,
        { paddingBottom: Math.max(insets.bottom, 10) + 90 },
      ];
    }
    return [styles.backdrop, styles.centerAlign];
  };

  const renderPointer = () => {
    if (current.placement === 'top-right') {
      return (
        <View
          style={[styles.arrowUp, { alignSelf: 'flex-end', marginRight: 10 }]}
        />
      );
    }
    if (current.placement === 'nav-2') {
      return (
        <View
          style={[styles.arrowDown, { marginLeft: tabCenters[1] - 30 }]}
        />
      );
    }
    if (current.placement === 'nav-3') {
      return (
        <View
          style={[styles.arrowDown, { marginLeft: tabCenters[2] - 30 }]}
        />
      );
    }
    if (current.placement === 'nav-4') {
      return (
        <View
          style={[styles.arrowDown, { marginLeft: tabCenters[3] - 30 }]}
        />
      );
    }
    return null;
  };

  const navBottom = Math.max(insets.bottom, 10) + 8;

  const renderSpotlightHighlight = () => {
    if (current.placement === 'top-right') {
      return (
        <Pressable
          onPress={handleNext}
          style={[
            styles.spotlightAddBtn,
            { top: insets.top + 10, right: 16 },
          ]}
        >
          <Ionicons name="add" size={32} color={theme.colors.textPrimary} />
        </Pressable>
      );
    }

    const navIndex =
      current.placement === 'nav-2'
        ? 1
        : current.placement === 'nav-3'
        ? 2
        : current.placement === 'nav-4'
        ? 3
        : -1;

    if (navIndex === -1) return null;

    return (
      <Pressable
        onPress={handleNext}
        style={[
          styles.spotlightNavBtn,
          {
            bottom: navBottom,
            left: tabCenters[navIndex] - 28,
          },
        ]}
      >
        {navIndex === 1 ? (
          <Ionicons
            name="people-outline"
            size={32}
            color={theme.colors.primary}
          />
        ) : navIndex === 2 ? (
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={30}
            color={theme.colors.primary}
          />
        ) : userAvatarImage ? (
          <Image
            source={userAvatarImage}
            style={styles.spotlightAvatar}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.spotlightAvatar} />
        )}
      </Pressable>
    );
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={handleNext}>
      <Pressable onPress={handleNext} style={getCardContainerStyle()}>
        {renderSpotlightHighlight()}
        {current.placement === 'top-right' ? renderPointer() : null}

        <Pressable onPress={(e) => e.stopPropagation()} style={styles.card}>
          {current.showCounter ? (
            <Text style={styles.stepText}>{tutorialStep} / 5</Text>
          ) : null}

          <Text style={styles.message}>{current.message}</Text>

          <PrimaryButton
            label={current.buttonLabel}
            onPress={handleNext}
            style={styles.nextBtn}
            textStyle={styles.nextBtnText}
          />
        </Pressable>

        {current.placement !== 'top-right' ? renderPointer() : null}
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingHorizontal: 24,
  },
  centerAlign: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRightAlign: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  bottomAlign: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card - 4,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    padding: 20,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.55,
    shadowRadius: 12,
    elevation: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.xs,
    fontWeight: '600',
  },
  skipText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sm,
  },
  message: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.md,
    lineHeight: 22,
  },
  nextBtn: {
    alignSelf: 'flex-end',
    minWidth: 78,
    minHeight: 34,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  nextBtnText: {
    fontSize: theme.typography.md,
  },
  arrowUp: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: theme.colors.primary,
  },
  arrowDown: {
    alignSelf: 'flex-start',
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.colors.primary,
  },
  spotlightAddBtn: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.iconButtonBg,
    borderWidth: 2.5,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  spotlightNavBtn: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.surface,
    borderWidth: 2.5,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  spotlightAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5E5E5',
  },
});
