import React, { useEffect, useRef } from 'react';
import {
  Dimensions,
  Keyboard,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  View,
} from 'react-native';

const MIN_CLEARANCE = 44;

export function useKeyboardClearance() {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scrollYRef = useRef(0);
  const keyboardHeightRef = useRef(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (e) => {
      keyboardHeightRef.current = e.endCoordinates.height;
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      keyboardHeightRef.current = 0;
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollYRef.current = e.nativeEvent.contentOffset.y;
  };

  const ensureClearance = (
    targetRef: React.RefObject<React.ComponentRef<typeof View> | null>
  ) => {
    setTimeout(() => {
      const kbHeight = keyboardHeightRef.current;
      if (!kbHeight || !targetRef.current || !scrollRef.current) return;

      targetRef.current.measureInWindow((_x, y, _width, height) => {
        const windowHeight = Dimensions.get('window').height;
        const keyboardTop = windowHeight - kbHeight;
        const fieldBottom = y + height;
        const neededScroll = fieldBottom + MIN_CLEARANCE - keyboardTop;

        if (neededScroll > 0) {
          scrollRef.current?.scrollTo({
            y: scrollYRef.current + neededScroll,
            animated: true,
          });
        }
      });
    }, 150);
  };

  return { scrollRef, onScroll, ensureClearance };
}
