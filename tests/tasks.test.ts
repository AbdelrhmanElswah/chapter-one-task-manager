import {
  addTask,
  DEFAULT_FILTERS,
  deleteTask,
  getStats,
  getVisibleTasks,
  restoreTask,
  TITLE_MAX_LENGTH,
  toggleTask,
  updateTask,
  validateTitle,
} from '../lib/tasks';
import type { Filters, SortOrder, Task, TaskDraft } from '../types/task';

const draft: TaskDraft = {
  title: 'New',
  description: '',
  priority: 'medium',
  category: 'personal',
  dueDate: null,
};

const makeTask = (id: number, changes: Partial<Task> = {}): Task => ({
  ...draft,
  id,
  title: `Task ${id}`,
  createdAt: id,
  completed: false,
  ...changes,
});

const ids = (tasks: Task[]) => tasks.map(({ id }) => id);
const visible = (tasks: Task[], filters: Partial<Filters> = {}, order: SortOrder = 'newest') =>
  ids(getVisibleTasks(tasks, { ...DEFAULT_FILTERS, ...filters }, order));

describe('validateTitle', () => {
  it('rejects blank titles and titles over the limit', () => {
    expect(validateTitle('')).not.toBeNull();
    expect(validateTitle(' \n\t ')).not.toBeNull();
    expect(validateTitle('a'.repeat(TITLE_MAX_LENGTH + 1))).not.toBeNull();
  });

  it('accepts a title at the limit, ignoring outer spaces', () => {
    expect(validateTitle(` ${'a'.repeat(TITLE_MAX_LENGTH)} `)).toBeNull();
  });
});

describe('changing tasks', () => {
  it('adds an active task with trimmed text', () => {
    const added = addTask([], { ...draft, title: '  Read  ', description: ' Ch. 1 ' }, 1, 99);
    expect(added).toEqual([
      { ...draft, id: 1, title: 'Read', description: 'Ch. 1', createdAt: 99, completed: false },
    ]);
  });

  it('ignores an invalid title when adding or editing', () => {
    const tasks = [makeTask(1)];
    expect(addTask(tasks, { ...draft, title: ' ' }, 2, 0)).toBe(tasks);
    expect(updateTask(tasks, 1, { ...draft, title: ' ' })).toBe(tasks);
  });

  it('edits one task and keeps its id, creation date and status', () => {
    const tasks = [makeTask(2), makeTask(1, { completed: true })];
    const edited = updateTask(tasks, 1, {
      title: ' Edited ',
      description: 'More',
      priority: 'high',
      category: 'work',
      dueDate: '2026-12-20',
    });
    expect(edited[0]).toBe(tasks[0]);
    expect(edited[1]).toEqual({
      id: 1,
      createdAt: 1,
      completed: true,
      title: 'Edited',
      description: 'More',
      priority: 'high',
      category: 'work',
      dueDate: '2026-12-20',
    });
  });

  it('completes and reopens only the matching task', () => {
    const tasks = [makeTask(2), makeTask(1)];
    const completed = toggleTask(tasks, 1);
    expect(completed.map((task) => task.completed)).toEqual([false, true]);
    expect(toggleTask(completed, 1)).toEqual(tasks);
  });

  it('deletes a task and restores it once', () => {
    const tasks = [makeTask(2), makeTask(1)];
    const remaining = deleteTask(tasks, 2);
    expect(ids(remaining)).toEqual([1]);
    const restored = restoreTask(remaining, tasks[0]);
    expect(visible(restored)).toEqual([2, 1]);
    expect(restoreTask(restored, tasks[0])).toBe(restored);
  });
});

describe('getStats', () => {
  it('counts tasks and rounds the percentage', () => {
    const tasks = [makeTask(1, { completed: true }), makeTask(2), makeTask(3)];
    expect(getStats(tasks)).toEqual({ total: 3, active: 2, completed: 1, percent: 33 });
  });

  it('shows 0% for an empty list', () => {
    expect(getStats([])).toEqual({ total: 0, active: 0, completed: 0, percent: 0 });
  });
});

describe('getVisibleTasks', () => {
  const tasks = [
    makeTask(1, { title: 'Write report', category: 'work', priority: 'high', completed: true }),
    makeTask(2, { title: 'Study', description: 'React REPORT', category: 'learning' }),
    makeTask(3, { title: 'مراجعة التصميم', category: 'work', priority: 'low' }),
  ];

  it('filters by status, category and priority', () => {
    expect(visible(tasks)).toEqual([3, 2, 1]);
    expect(visible(tasks, { status: 'active' })).toEqual([3, 2]);
    expect(visible(tasks, { status: 'completed' })).toEqual([1]);
    expect(visible(tasks, { category: 'work' })).toEqual([3, 1]);
    expect(visible(tasks, { priority: 'high' })).toEqual([1]);
  });

  it('searches titles and descriptions, ignoring case and outer spaces', () => {
    expect(visible(tasks, { query: ' Report ' })).toEqual([2, 1]);
    expect(visible(tasks, { query: 'التصميم' })).toEqual([3]);
    expect(visible(tasks, { query: 'missing' })).toEqual([]);
  });

  it('treats special characters in a search as plain text', () => {
    expect(visible([makeTask(1, { title: 'Pay (50%)' })], { query: '(50%' })).toEqual([1]);
    expect(visible(tasks, { query: '.*' })).toEqual([]);
  });

  it('combines every filter', () => {
    expect(visible(tasks, { status: 'active', category: 'work', query: 'report' })).toEqual([]);
    expect(visible(tasks, { status: 'completed', category: 'work', query: 'report' })).toEqual([1]);
  });

  it('sorts by priority, then newest', () => {
    const mixed = [
      makeTask(1, { priority: 'low' }),
      makeTask(2, { priority: 'high' }),
      makeTask(3, { priority: 'medium' }),
      makeTask(4, { priority: 'high' }),
    ];
    expect(visible(mixed, {}, 'priority')).toEqual([4, 2, 3, 1]);
  });

  it('sorts by the closest due date and puts undated tasks last', () => {
    const dated = [
      makeTask(1, { dueDate: '2027-01-02' }),
      makeTask(2),
      makeTask(3, { dueDate: '2026-12-31' }),
      makeTask(4),
    ];
    expect(visible(dated, {}, 'dueDate')).toEqual([3, 1, 4, 2]);
  });

  it('does not change the original list', () => {
    const original = [...tasks];
    visible(tasks, {}, 'priority');
    expect(tasks).toEqual(original);
  });
});
