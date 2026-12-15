import { useEffect } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { layout, radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { AppText } from './AppText';

type Props = {
  title: string;
  onUndo: () => void;
};

export function UndoBar({ title, onUndo }: Props) {
  const colors = useColors();

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`Deleted ${title}. Undo is available.`);
  }, [title]);

  return (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(200)}
      style={[styles.bar, { backgroundColor: colors.snackbar }]}
    >
      <AppText color="onSnackbar" numberOfLines={1} style={styles.message}>
        Deleted “{title}”
      </AppText>
      <Pressable
        style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        onPress={onUndo}
        accessibilityRole="button"
        accessibilityLabel="Undo delete"
      >
        <AppText variant="label" color="snackbarAction">
          Undo
        </AppText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingStart: spacing.lg,
    borderRadius: radius.md,
  },
  message: { flex: 1 },
  action: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  pressed: { opacity: 0.6 },
});
