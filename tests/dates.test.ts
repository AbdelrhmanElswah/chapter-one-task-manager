import { addDays, formatDueDate, fromDateKey, isOverdue, toDateKey } from '../lib/dates';
import type { Task } from '../types/task';

const today = new Date(2026, 11, 31, 23, 59);

it('converts local dates to keys and back', () => {
  expect(toDateKey(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05');
  expect(toDateKey(fromDateKey('2028-02-29'))).toBe('2028-02-29');
});

it('crosses month and year ends', () => {
  expect(toDateKey(addDays(today, 1))).toBe('2027-01-01');
});

it('uses relative names near today', () => {
  expect(formatDueDate('2026-12-30', today)).toBe('Yesterday');
  expect(formatDueDate('2026-12-31', today)).toBe('Today');
  expect(formatDueDate('2027-01-01', today)).toBe('Tomorrow');
  expect(formatDueDate('2027-01-02', today)).toBe('Jan 2, 2027');
});

it('marks only past, active tasks as overdue', () => {
  const task = { completed: false, dueDate: '2026-12-30' } as Task;
  expect(isOverdue(task, today)).toBe(true);
  expect(isOverdue({ ...task, completed: true }, today)).toBe(false);
  expect(isOverdue({ ...task, dueDate: '2026-12-31' }, today)).toBe(false);
  expect(isOverdue({ ...task, dueDate: null }, today)).toBe(false);
});
