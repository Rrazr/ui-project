import React from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';

interface OnboardingDotsProps {
  step: 1 | 2 | 3 | 4;
}

export function OnboardingDots({ step }: OnboardingDotsProps) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4].map((index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === step ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingTop: 12,
    paddingBottom: 8,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
  },
  dotInactive: {
    backgroundColor: theme.colors.dotInactive,
  },
});
