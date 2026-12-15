import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

import { useColors } from '../hooks/useColors';
import type { Task } from '../types/task';

type Props = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export function TaskItem({ task, onToggle, onDelete }: Props) {
  const colors = useColors();
  const [visibility] = useState(() => new Animated.Value(0));
  const [check] = useState(() => new Animated.Value(task.completed ? 1 : 0));

  useEffect(() => {
    Animated.timing(visibility, { toValue: 1, duration: 180, useNativeDriver: true }).start();
  }, [visibility]);

  useEffect(() => {
    Animated.spring(check, { toValue: task.completed ? 1 : 0, useNativeDriver: true }).start();
  }, [check, task.completed]);

  // Delete even if the animation is interrupted, e.g. by switching filters.
  const remove = () =>
    Animated.timing(visibility, { toValue: 0, duration: 180, useNativeDriver: true }).start(() =>
      onDelete(task.id),
    );

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: visibility,
          transform: [
            { translateX: visibility.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) },
          ],
        },
      ]}
    >
      <Pressable
        style={styles.toggle}
        onPress={() => onToggle(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        aria-checked={task.completed}
        accessibilityLabel={task.title}
      >
        <Animated.View
          style={[
            styles.checkbox,
            { borderColor: task.completed ? colors.primary : colors.textMuted },
          ]}
        >
          <Animated.View
            style={[
              styles.checkFill,
              { backgroundColor: colors.primary, opacity: check, transform: [{ scale: check }] },
            ]}
          >
            <Text style={[styles.checkMark, { color: colors.onPrimary }]}>✓</Text>
          </Animated.View>
        </Animated.View>
        <Text
          style={[
            styles.title,
            { color: colors.text },
            task.completed && { color: colors.textMuted, textDecorationLine: 'line-through' },
          ]}
        >
          {task.title}
        </Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.delete, pressed && { opacity: 0.6 }]}
        onPress={remove}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
      >
        <Text style={[styles.deleteText, { color: colors.danger }]}>Delete</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14 },
  toggle: {
    flex: 1,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingLeft: 16,
  },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2 },
  checkFill: {
    position: 'absolute',
    top: -2,
    left: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { fontSize: 15, lineHeight: 18, fontWeight: '700' },
  title: { flex: 1, fontSize: 16, lineHeight: 22 },
  delete: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  deleteText: { fontSize: 14, fontWeight: '600' },
});
