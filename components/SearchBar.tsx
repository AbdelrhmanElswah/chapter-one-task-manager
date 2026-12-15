import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { radius, spacing, typography } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { getTextDirection } from '../lib/textDirection';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: Props) {
  const colors = useColors();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.surface,
          borderColor: isFocused ? colors.primary : colors.border,
        },
      ]}
    >
      <Icon name="search" color="textMuted" />
      <TextInput
        style={[styles.input, { color: colors.text }, value ? getTextDirection(value) : null]}
        value={value}
        onChangeText={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Search tasks"
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        autoCorrect={false}
        accessibilityLabel="Search tasks"
      />
      {value !== '' && <IconButton icon="x" label="Clear search" onPress={() => onChange('')} />}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingStart: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    paddingVertical: 0,
    // The whole bar shows focus, so the browser's inner outline is not needed.
    outlineStyle: 'solid',
    outlineWidth: 0,
    fontSize: typography.bodyStrong.fontSize,
  },
});
