import { useRef, useState } from 'react';

import { addTask, deleteTask, toggleTask } from '../lib/tasks';
import type { Task } from '../types/task';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const lastId = useRef(0);

  return {
    tasks,
    addTask: (title: string) => {
      const id = ++lastId.current;
      setTasks((current) => addTask(current, id, title));
    },
    toggleTask: (id: number) => setTasks((current) => toggleTask(current, id)),
    deleteTask: (id: number) => setTasks((current) => deleteTask(current, id)),
  };
}
