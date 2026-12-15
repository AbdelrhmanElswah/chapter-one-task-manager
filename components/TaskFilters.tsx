import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CATEGORIES, PRIORITIES, STATUSES } from '../constants/options';
import { layout, radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import type { Filters } from '../types/task';
import { AppText } from './AppText';
import { Chip } from './Chip';

type Props = {
  filters: Filters;
  onChange: (changes: Partial<Filters>) => void;
};

export function TaskFilters({ filters, onChange }: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <View style={[styles.tabs, { backgroundColor: colors.track }]} accessibilityRole="tablist">
        {STATUSES.map(({ value, label }) => {
          const isSelected = value === filters.status;
          return (
            <Pressable
              key={value}
              style={[styles.tab, isSelected && { backgroundColor: colors.tabSelected }]}
              onPress={() => onChange({ status: value })}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
              aria-selected={isSelected}
            >
              <AppText variant="label" color={isSelected ? 'text' : 'textMuted'}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={styles.chipScroll}
        contentContainerStyle={styles.chips}
      >
        {CATEGORIES.map(({ value, label, icon }) => {
          const selected = value === filters.category;
          return (
            <Chip
              key={value}
              label={label}
              icon={icon}
              selected={selected}
              accessibilityLabel={`Category: ${label}`}
              onPress={() => onChange({ category: selected ? null : value })}
            />
          );
        })}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        {PRIORITIES.map(({ value, label }) => {
          const selected = value === filters.priority;
          return (
            <Chip
              key={value}
              label={label}
              icon="flag"
              selected={selected}
              accessibilityLabel={`Priority: ${label}`}
              onPress={() => onChange({ priority: selected ? null : value })}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  tabs: { flexDirection: 'row', borderRadius: radius.md, padding: spacing.xs },
  tab: {
    flex: 1,
    minHeight: layout.touchTarget,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Lets the chips scroll to the screen edge while the rest keeps its margin.
  chipScroll: { marginHorizontal: -spacing.xl, flexGrow: 0 },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: spacing.xs },
  divider: { width: 1, marginVertical: spacing.sm },
});
