import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '../hooks/useColors';

type Props = {
  total: number;
  completed: number;
};

export function TaskStats({ total, completed }: Props) {
  const colors = useColors();
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
        Task Manager
      </Text>
      <View style={styles.summary}>
        <Text style={[styles.label, { color: colors.textMuted }]}>
          {total ? `${completed} of ${total} completed` : 'No tasks yet'}
        </Text>
        <Text style={[styles.label, { color: colors.primary }]}>{percent}%</Text>
      </View>
      <View
        style={[styles.track, { backgroundColor: colors.track }]}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Completed tasks"
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <View style={[styles.fill, { backgroundColor: colors.primary, width: `${percent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  title: { fontSize: 30, fontWeight: '700' },
  summary: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 15, fontWeight: '500' },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
});
