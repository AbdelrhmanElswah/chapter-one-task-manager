import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { spacing } from '../constants/theme';
import { addDays, formatDueDate, toDateKey } from '../lib/dates';
import { Chip } from './Chip';
import { DatePicker } from './DatePicker';

type Props = {
  value: string | null;
  onChange: (value: string | null) => void;
};

export function DueDateField({ value, onChange }: Props) {
  const [isPicking, setIsPicking] = useState(false);
  const now = new Date();
  const today = toDateKey(now);
  const presets = [
    { label: 'No date', date: null },
    { label: 'Today', date: today },
    { label: 'Tomorrow', date: toDateKey(addDays(now, 1)) },
  ];
  const customLabel = presets.some(({ date }) => date === value)
    ? null
    : formatDueDate(value!, now);

  return (
    <View style={styles.container}>
      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="Due date">
        {presets.map(({ label, date }) => (
          <Chip
            key={label}
            role="radio"
            label={label}
            selected={date === value}
            onPress={() => {
              onChange(date);
              setIsPicking(false);
            }}
          />
        ))}
        <Chip
          role="radio"
          icon="calendar"
          label={customLabel ?? 'Pick a date'}
          selected={customLabel !== null}
          onPress={() => {
            Keyboard.dismiss();
            setIsPicking(true);
          }}
        />
      </View>
      {isPicking && (
        <DatePicker value={value} onChange={onChange} onClose={() => setIsPicking(false)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
