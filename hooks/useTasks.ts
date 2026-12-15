import { useEffect, useRef, useState } from 'react';

import { addTask, deleteTask, restoreTask, toggleTask, updateTask } from '../lib/tasks';
import type { Task, TaskDraft } from '../types/task';

export const UNDO_DURATION_MS = 5000;

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [lastDeleted, setLastDeleted] = useState<Task | null>(null);
  const lastId = useRef(0);

  useEffect(() => {
    if (!lastDeleted) return;
    const timer = setTimeout(() => setLastDeleted(null), UNDO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [lastDeleted]);

  return {
    tasks,
    /** The task that Undo would bring back, or null once the time is up. */
    lastDeleted,
    addTask: (draft: TaskDraft) => {
      const id = ++lastId.current;
      const createdAt = Date.now();
      setTasks((current) => addTask(current, draft, id, createdAt));
    },
    updateTask: (id: number, draft: TaskDraft) =>
      setTasks((current) => updateTask(current, id, draft)),
    toggleTask: (id: number) => setTasks((current) => toggleTask(current, id)),
    deleteTask: (task: Task) => {
      setTasks((current) => deleteTask(current, task.id));
      setLastDeleted(task);
    },
    undoDelete: () => {
      if (!lastDeleted) return;
      setTasks((current) => restoreTask(current, lastDeleted));
      setLastDeleted(null);
    },
  };
}
