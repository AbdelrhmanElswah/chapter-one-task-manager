import type { Filters, SortOrder, Task, TaskDraft } from '../types/task';

export const TITLE_MAX_LENGTH = 120;
export const DESCRIPTION_MAX_LENGTH = 500;

export const DEFAULT_FILTERS: Filters = {
  status: 'all',
  category: null,
  priority: null,
  query: '',
};

/** Returns the message to show, or null when the title is valid. */
export function validateTitle(title: string): string | null {
  const { length } = title.trim();
  if (!length) return 'Enter a title for this task.';
  if (length > TITLE_MAX_LENGTH) return `Use ${TITLE_MAX_LENGTH} characters or fewer.`;
  return null;
}

function trimDraft(draft: TaskDraft): TaskDraft {
  return { ...draft, title: draft.title.trim(), description: draft.description.trim() };
}

export function addTask(tasks: Task[], draft: TaskDraft, id: number, createdAt: number): Task[] {
  if (validateTitle(draft.title)) return tasks;
  return [{ ...trimDraft(draft), id, createdAt, completed: false }, ...tasks];
}

export function updateTask(tasks: Task[], id: number, draft: TaskDraft): Task[] {
  if (validateTitle(draft.title)) return tasks;
  return tasks.map((task) => (task.id === id ? { ...task, ...trimDraft(draft) } : task));
}

export function toggleTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}

export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function restoreTask(tasks: Task[], task: Task): Task[] {
  // A double tap on Undo must not add the task twice.
  return tasks.some(({ id }) => id === task.id) ? tasks : [task, ...tasks];
}

export function getStats(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  return {
    total,
    completed,
    active: total - completed,
    percent: total ? Math.round((completed / total) * 100) : 0,
  };
}

export type TaskStats = ReturnType<typeof getStats>;

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

function compareTasks(a: Task, b: Task, order: SortOrder): number {
  if (order === 'priority' && a.priority !== b.priority) {
    return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
  }
  if (order === 'dueDate' && a.dueDate !== b.dueDate) {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  }
  return b.id - a.id;
}

export function getVisibleTasks(tasks: Task[], filters: Filters, order: SortOrder): Task[] {
  const query = filters.query.trim().toLowerCase();
  return tasks
    .filter(
      (task) =>
        (filters.status === 'all' || task.completed === (filters.status === 'completed')) &&
        (!filters.category || task.category === filters.category) &&
        (!filters.priority || task.priority === filters.priority) &&
        `${task.title}\n${task.description}`.toLowerCase().includes(query),
    )
    .sort((a, b) => compareTasks(a, b, order));
}
