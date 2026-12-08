import React, { useRef } from 'react';
import {
  Pressable,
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
  onContentSizeChange,
  ...rest
}: LabeledInputProps) {
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Pressable
        onPress={() => inputRef.current?.focus()}
        style={[styles.inputBox, rest.multiline && styles.multilineBox]}
      >
        {iconName ? (
          <Ionicons
            name={iconName}
            size={20}
            color={theme.colors.textSecondary}
            style={styles.icon}
          />
        ) : null}
        <TextInput
          ref={inputRef}
          placeholderTextColor={theme.colors.textSecondary}
          scrollEnabled={rest.multiline ? false : rest.scrollEnabled}
          onContentSizeChange={onContentSizeChange}
          style={[
            rest.multiline ? styles.multilineInput : styles.input,
            style,
          ]}
          {...rest}
        />
      </Pressable>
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
    flexDirection: 'column',
    alignItems: 'stretch',
    paddingVertical: 10,
    minHeight: 120,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingVertical: 12,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
    letterSpacing: 0.3,
  },
  multilineInput: {
    width: '100%',
    color: theme.colors.textPrimary,
    fontSize: theme.typography.sm,
    letterSpacing: 0.3,
    textAlignVertical: 'top',
    lineHeight: 20,
    minHeight: 100,
  },
});
