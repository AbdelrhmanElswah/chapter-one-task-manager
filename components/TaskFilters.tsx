import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useColors } from '../hooks/useColors';
import type { TaskFilter } from '../types/task';

const FILTERS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

type Props = {
  selected: TaskFilter;
  onSelect: (filter: TaskFilter) => void;
};

export function TaskFilters({ selected, onSelect }: Props) {
  const colors = useColors();

  return (
    <View style={[styles.row, { backgroundColor: colors.track }]} accessibilityRole="tablist">
      {FILTERS.map(({ value, label }) => {
        const isSelected = value === selected;
        return (
          <Pressable
            key={value}
            style={[styles.tab, isSelected && { backgroundColor: colors.surface }]}
            onPress={() => onSelect(value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            aria-selected={isSelected}
          >
            <Text style={[styles.label, { color: isSelected ? colors.text : colors.textMuted }]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', borderRadius: 14, padding: 4 },
  tab: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 14, fontWeight: '600' },
});
