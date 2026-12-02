import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

interface LabeledInputProps extends TextInputProps {
  label?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  containerStyle?: ViewStyle;
}

export function LabeledInput({
  label,
  iconName,
  containerStyle,
  style,
  ...rest
}: LabeledInputProps) {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputBox, rest.multiline && styles.multilineBox]}>
        {iconName ? (
          <Ionicons
            name={iconName}
            size={20}
            color={theme.colors.textSecondary}
            style={styles.icon}
          />
        ) : null}
        <TextInput
          placeholderTextColor={theme.colors.textSecondary}
          style={[styles.input, rest.multiline && styles.multilineInput, style]}
          {...rest}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: 8,
  },
  label: {
    fontSize: theme.typography.sm,
    fontWeight: '500',
    color: theme.colors.textMuted,
    letterSpacing: 0.4,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.input,
    borderWidth: 1,
    borderColor: 'rgba(18, 18, 18, 0.25)',
    minHeight: 48,
    paddingHorizontal: 14,
  },
  multilineBox: {
    alignItems: 'flex-start',
    paddingVertical: 12,
    minHeight: 110,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
    letterSpacing: 0.3,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 86,
  },
});
