import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface CheckerPlaceholderProps {
  size: number;
  circle?: boolean;
  style?: ViewStyle;
}

export function CheckerPlaceholder({
  size,
  circle = false,
  style,
}: CheckerPlaceholderProps) {
  return (
    <View
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderRadius: circle ? size / 2 : 10,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#E5E5E5',
    borderWidth: 1,
    borderColor: '#565656',
  },
});
