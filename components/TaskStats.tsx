import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import type { TaskStats as Stats } from '../lib/tasks';
import { AppText } from './AppText';

export function TaskStats({ total, active, completed, percent }: Stats) {
  const colors = useColors();
  const fillStyle = useAnimatedStyle(() => ({ width: withTiming(`${percent}%`) }));

  return (
    <View style={[styles.card, { backgroundColor: colors.hero }]}>
      <View style={styles.summary}>
        <AppText variant="display" color="onHero">
          {percent}%
        </AppText>
        <AppText color="heroMuted" style={styles.summaryText}>
          {total ? `${completed} of ${total} completed` : 'No tasks yet'}
        </AppText>
      </View>
      <View
        style={[styles.track, { backgroundColor: colors.heroTrack }]}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Completed tasks"
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <Animated.View style={[styles.fill, { backgroundColor: colors.heroAccent }, fillStyle]} />
      </View>
      <View style={styles.counts}>
        <Count label="Total" value={total} />
        <Count label="Active" value={active} />
        <Count label="Completed" value={completed} />
      </View>
    </View>
  );
}

function Count({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.count} accessible accessibilityLabel={`${label}: ${value}`}>
      <AppText variant="title" color="onHero">
        {value}
      </AppText>
      <AppText variant="caption" color="heroMuted">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: spacing.xl, gap: spacing.lg },
  summary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    columnGap: spacing.md,
  },
  summaryText: { flexShrink: 1 },
  track: { height: 8, borderRadius: radius.full, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full },
  counts: { flexDirection: 'row', gap: spacing.md },
  count: { flex: 1 },
});
