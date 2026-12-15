import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { layout, radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { fromDateKey, toDateKey } from '../lib/dates';
import { AppText } from './AppText';
import { Button } from './Button';

export type DatePickerProps = {
  value: string | null;
  onChange: (value: string | null) => void;
  onClose: () => void;
};

/**
 * The iOS calendar in a centered dialog, so it is fully visible wherever the form is scrolled.
 * Android and web have their own files.
 */
export function DatePicker({ value, onChange, onClose }: DatePickerProps) {
  const colors = useColors();
  const [date, setDate] = useState(() => (value ? fromDateKey(value) : new Date()));

  const confirm = () => {
    onChange(toDateKey(date));
    onClose();
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <View style={[styles.overlay, { backgroundColor: colors.scrim }]}>
        <View style={[styles.dialog, { backgroundColor: colors.surface }]} accessibilityViewIsModal>
          <AppText variant="title" style={styles.title} accessibilityRole="header">
            Due date
          </AppText>
          <DateTimePicker
            mode="date"
            display="inline"
            value={date}
            accentColor={colors.primary}
            onValueChange={(_event, next) => setDate(next)}
          />
          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Cancel date"
            >
              <AppText variant="bodyStrong" color="textMuted">
                Cancel
              </AppText>
            </Pressable>
            <Button label="Done" onPress={confirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.md },
  // The narrow padding leaves the calendar the 280 points it needs on the smallest screens.
  dialog: {
    width: '100%',
    maxWidth: 380,
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
  },
  title: { paddingHorizontal: spacing.sm },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  cancel: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  pressed: { opacity: 0.6 },
});
