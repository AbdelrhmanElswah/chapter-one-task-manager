import type { Task } from '../types/task';

/** Formats a local date as YYYY-MM-DD, which also sorts correctly as text. */
export function toDateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDueDate(key: string, today: Date): string {
  if (key === toDateKey(today)) return 'Today';
  if (key === toDateKey(addDays(today, 1))) return 'Tomorrow';
  if (key === toDateKey(addDays(today, -1))) return 'Yesterday';
  return formatDate(fromDateKey(key));
}

export function isOverdue(task: Task, today: Date): boolean {
  return !task.completed && task.dueDate !== null && task.dueDate < toDateKey(today);
}
