import { useState } from 'react';
import { Appearance, Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { IconButton } from '../components/IconButton';
import { SearchBar } from '../components/SearchBar';
import { TaskCard } from '../components/TaskCard';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskStats } from '../components/TaskStats';
import { UndoBar } from '../components/UndoBar';
import { SORT_ORDERS } from '../constants/options';
import { colors as palettes, layout, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { useTasks } from '../hooks/useTasks';
import { selectionHaptic, successHaptic, warningHaptic } from '../lib/haptics';
import { DEFAULT_FILTERS, getStats, getVisibleTasks } from '../lib/tasks';
import type { Filters, Task, TaskDraft } from '../types/task';

export function TasksScreen() {
  const colors = useColors();
  const isDark = colors === palettes.dark;
  const { tasks, lastDeleted, addTask, updateTask, toggleTask, deleteTask, undoDelete } =
    useTasks();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortIndex, setSortIndex] = useState(0);
  // `session` gives every opening a fresh form, even while the last one is still closing.
  const [form, setForm] = useState({ session: 0, isOpen: false, task: null as Task | null });

  const today = new Date();
  const sort = SORT_ORDERS[sortIndex];
  const visibleTasks = getVisibleTasks(tasks, filters, sort.value);

  const changeFilters = (changes: Partial<Filters>) =>
    setFilters((current) => ({ ...current, ...changes }));

  const openForm = (task: Task | null) =>
    setForm(({ session }) => ({ session: session + 1, isOpen: true, task }));
  const closeForm = () => setForm((current) => ({ ...current, isOpen: false }));

  const handleSubmit = (draft: TaskDraft) => {
    if (form.task) {
      updateTask(form.task.id, draft);
    } else {
      addTask(draft);
      // Otherwise the new task could be hidden by the current filters.
      setFilters(DEFAULT_FILTERS);
    }
    successHaptic();
    closeForm();
  };

  const handleToggle = (task: Task) => {
    toggleTask(task.id);
    if (task.completed) selectionHaptic();
    else successHaptic();
  };

  const handleDelete = (task: Task) => {
    deleteTask(task);
    warningHaptic();
  };

  const handleUndo = () => {
    undoDelete();
    selectionHaptic();
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.titles}>
          <AppText variant="heading" accessibilityRole="header">
            TaskFlow
          </AppText>
          <AppText color="textMuted">
            {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </AppText>
        </View>
        {/* Browsers cannot override the theme this way, so the web version follows the system. */}
        {Platform.OS !== 'web' && (
          <IconButton
            icon={isDark ? 'sun' : 'moon'}
            label={isDark ? 'Use light theme' : 'Use dark theme'}
            onPress={() => Appearance.setColorScheme(isDark ? 'light' : 'dark')}
          />
        )}
      </View>
      <TaskStats {...getStats(tasks)} />
      {tasks.length > 0 && (
        <>
          <SearchBar value={filters.query} onChange={(query) => changeFilters({ query })} />
          <TaskFilters filters={filters} onChange={changeFilters} />
          <View style={styles.listHeading}>
            <AppText variant="label" color="textMuted">
              {visibleTasks.length === 1 ? '1 task' : `${visibleTasks.length} tasks`}
            </AppText>
            <Pressable
              style={({ pressed }) => [styles.sort, pressed && styles.pressed]}
              onPress={() => setSortIndex((index) => (index + 1) % SORT_ORDERS.length)}
              accessibilityRole="button"
              accessibilityLabel={`Sort: ${sort.label}`}
              accessibilityHint="Switches to the next sort order"
            >
              <Icon name="sliders" size={15} color="primary" />
              <AppText variant="label" color="primary">
                Sort: {sort.label}
              </AppText>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Animated.FlatList
          data={visibleTasks}
          keyExtractor={(task) => String(task.id)}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              today={today}
              onToggle={handleToggle}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          )}
          itemLayoutAnimation={LinearTransition.duration(220)}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListHeaderComponent={header}
          ListEmptyComponent={
            <TasksEmptyState
              hasTasks={tasks.length > 0}
              filters={filters}
              onClear={() => setFilters(DEFAULT_FILTERS)}
            />
          }
        />
        <View style={styles.footer}>
          {lastDeleted && (
            <UndoBar key={lastDeleted.id} title={lastDeleted.title} onUndo={handleUndo} />
          )}
          <View style={styles.addButton}>
            <Button icon="plus" label="New task" onPress={() => openForm(null)} />
          </View>
        </View>
      </View>
      <Modal visible={form.isOpen} animationType="slide" onRequestClose={closeForm}>
        <SafeAreaProvider>
          <TaskForm
            key={form.session}
            task={form.task}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </SafeAreaProvider>
      </Modal>
    </SafeAreaView>
  );
}

type EmptyProps = { hasTasks: boolean; filters: Filters; onClear: () => void };

function TasksEmptyState({ hasTasks, filters, onClear }: EmptyProps) {
  if (!hasTasks) {
    return (
      <EmptyState
        icon="clipboard"
        title="Plan your day"
        message="Add your first task to start tracking your progress."
      />
    );
  }
  const query = filters.query.trim();
  if (query || filters.category || filters.priority) {
    return (
      <EmptyState
        icon="search"
        title="No matching tasks"
        message={
          query ? `Nothing here matches “${query}”.` : 'No tasks match the filters you picked.'
        }
        action={{ label: 'Clear filters', onPress: onClear }}
      />
    );
  }
  return filters.status === 'completed' ? (
    <EmptyState
      icon="circle"
      title="Nothing completed yet"
      message="Tasks you complete will show up here."
    />
  ) : (
    <EmptyState icon="check-circle" title="All caught up" message="You have no active tasks." />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center' },
  // The bottom space keeps the last task clear of the undo bar and the add button.
  list: { gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: 148 },
  header: { gap: spacing.lg, paddingTop: spacing.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  titles: { flex: 1 },
  listHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sort: {
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingStart: spacing.lg,
  },
  pressed: { opacity: 0.6 },
  footer: {
    position: 'absolute',
    bottom: spacing.lg,
    start: spacing.xl,
    end: spacing.xl,
    gap: spacing.md,
    pointerEvents: 'box-none',
  },
  addButton: { alignSelf: 'flex-end' },
});
