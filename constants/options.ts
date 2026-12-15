import type { Category, Priority, SortOrder, StatusFilter } from '../types/task';

export const STATUSES: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export const CATEGORIES = [
  { value: 'work', label: 'Work', icon: 'briefcase' },
  { value: 'personal', label: 'Personal', icon: 'user' },
  { value: 'learning', label: 'Learning', icon: 'book-open' },
] as const satisfies { value: Category; label: string; icon: string }[];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export const SORT_ORDERS: { value: SortOrder; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
];
