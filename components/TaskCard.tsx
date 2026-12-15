import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { CATEGORIES, PRIORITIES } from '../constants/options';
import { layout, radius, spacing, type ColorToken } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { formatDueDate, isOverdue } from '../lib/dates';
import type { Task } from '../types/task';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  task: Task;
  today: Date;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export function TaskCard({ task, today, onToggle, onEdit, onDelete }: Props) {
  const colors = useColors();
  const { title, description, completed } = task;
  const category = CATEGORIES.find(({ value }) => value === task.category)!;
  const priority = PRIORITIES.find(({ value }) => value === task.priority)!;
  const overdue = isOverdue(task, today);
  const due = task.dueDate && `${overdue ? 'Overdue: ' : ''}${formatDueDate(task.dueDate, today)}`;

  const checkStyle = useAnimatedStyle(() => ({
    opacity: withTiming(completed ? 1 : 0, { duration: 150 }),
    transform: [{ scale: withSpring(completed ? 1 : 0.4) }],
  }));

  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      exiting={FadeOut.duration(180)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <Pressable
        style={styles.toggle}
        onPress={() => onToggle(task)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        aria-checked={completed}
        accessibilityLabel={title}
      >
        <View
          style={[styles.checkbox, { borderColor: completed ? colors.primary : colors.textMuted }]}
        >
          <Animated.View
            style={[styles.checkFill, { backgroundColor: colors.primary }, checkStyle]}
          >
            <Icon name="check" size={16} color="onPrimary" />
          </Animated.View>
        </View>
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
        onPress={() => onEdit(task)}
        accessibilityRole="button"
        accessibilityLabel={[
          `Edit ${title}`,
          description,
          `${priority.label} priority`,
          category.label,
          due && (overdue ? due : `Due ${due}`),
        ]
          .filter(Boolean)
          .join(', ')}
      >
        <AppText
          variant="bodyStrong"
          color={completed ? 'textMuted' : 'text'}
          userText={title}
          numberOfLines={3}
          style={completed && styles.completed}
        />
        {description !== '' && (
          <AppText color="textMuted" userText={description} numberOfLines={2} />
        )}
        <View style={styles.meta}>
          <Meta
            icon="flag"
            label={priority.label}
            color={completed ? 'textMuted' : task.priority}
          />
          <Meta icon={category.icon} label={category.label} color="textMuted" />
          {due && <Meta icon="calendar" label={due} color={overdue ? 'danger' : 'textMuted'} />}
        </View>
      </Pressable>
      <IconButton icon="trash-2" label={`Delete ${title}`} onPress={() => onDelete(task)} />
    </Animated.View>
  );
}

function Meta({ icon, label, color }: { icon: IconName; label: string; color: ColorToken }) {
  return (
    <View style={styles.metaItem}>
      <Icon name={icon} size={13} color={color} />
      <AppText variant="caption" color={color}>
        {label}
      </AppText>
    </View>
  );
}

const CHECKBOX_SIZE = 26;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.xs,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  toggle: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkbox: {
    width: CHECKBOX_SIZE,
    height: CHECKBOX_SIZE,
    borderWidth: 2,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkFill: {
    width: CHECKBOX_SIZE,
    height: CHECKBOX_SIZE,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, minWidth: 0, gap: spacing.xs, paddingVertical: 10, paddingStart: spacing.xs },
  pressed: { opacity: 0.6 },
  completed: { textDecorationLine: 'line-through' },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.lg,
    rowGap: spacing.xs,
    marginTop: spacing.xs,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
