import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { TaskFilters } from './components/TaskFilters';
import { TaskInput } from './components/TaskInput';
import { TaskItem } from './components/TaskItem';
import { TaskStats } from './components/TaskStats';
import { useColors } from './hooks/useColors';
import { useTasks } from './hooks/useTasks';
import { filterTasks } from './lib/tasks';
import type { TaskFilter } from './types/task';

const EMPTY_MESSAGES: Record<TaskFilter, string> = {
  all: 'Add your first task above to get started.',
  active: 'No active tasks.',
  completed: 'No completed tasks yet.',
};

export default function App() {
  const colors = useColors();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>('all');

  const handleAdd = (title: string) => {
    addTask(title);
    // A new task is never completed, so it would be hidden under this filter.
    if (filter === 'completed') setFilter('all');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <TaskStats
            total={tasks.length}
            completed={filterTasks(tasks, 'completed').length}
          />
          <TaskInput onAdd={handleAdd} />
          <TaskFilters selected={filter} onSelect={setFilter} />
          <FlatList
            style={styles.list}
            contentContainerStyle={styles.listContent}
            data={filterTasks(tasks, filter)}
            keyExtractor={(task) => String(task.id)}
            renderItem={({ item }) => (
              <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
            )}
            ListEmptyComponent={
              <Text style={[styles.empty, { color: colors.textMuted }]}>
                {EMPTY_MESSAGES[filter]}
              </Text>
            }
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          />
        </View>
      </SafeAreaView>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  list: { flex: 1 },
  listContent: { gap: 10, paddingBottom: 24 },
  empty: { textAlign: 'center', fontSize: 16, marginTop: 48 },
});
