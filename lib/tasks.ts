import type { Task, TaskFilter } from '../types/task';

export function addTask(tasks: Task[], id: number, title: string): Task[] {
  const trimmed = title.trim();
  return trimmed ? [{ id, title: trimmed, completed: false }, ...tasks] : tasks;
}

export function toggleTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}

export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === 'all') return tasks;
  return tasks.filter((task) => task.completed === (filter === 'completed'));
}
