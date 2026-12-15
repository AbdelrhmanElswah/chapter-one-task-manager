export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'learning';

/** The fields a person fills in. */
export type TaskDraft = {
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  /** Local calendar date as YYYY-MM-DD, so it never shifts between time zones. */
  dueDate: string | null;
};

export type Task = TaskDraft & {
  /** Increases with every new task, so it also gives the creation order. */
  id: number;
  createdAt: number;
  completed: boolean;
};

export type StatusFilter = 'all' | 'active' | 'completed';

export type Filters = {
  status: StatusFilter;
  category: Category | null;
  priority: Priority | null;
  query: string;
};

export type SortOrder = 'newest' | 'dueDate' | 'priority';
