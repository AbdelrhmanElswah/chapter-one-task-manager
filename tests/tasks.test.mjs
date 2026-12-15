import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addTask, deleteTask, filterTasks, toggleTask } from '../lib/tasks.ts';

const tasks = [
  { id: 2, title: 'Second', completed: true },
  { id: 1, title: 'First', completed: false },
];

test('addTask trims the title and puts the new task first', () => {
  assert.deepEqual(addTask(tasks, 3, '  Third  '), [
    { id: 3, title: 'Third', completed: false },
    ...tasks,
  ]);
});

test('addTask ignores a blank title', () => {
  assert.equal(addTask(tasks, 3, '   '), tasks);
});

test('toggleTask flips only the matching task', () => {
  const toggled = toggleTask(tasks, 1);
  assert.deepEqual(toggled.map((task) => task.completed), [true, true]);
  assert.deepEqual(toggleTask(toggled, 1), tasks);
});

test('deleteTask removes only the matching task', () => {
  assert.deepEqual(deleteTask(tasks, 2), [tasks[1]]);
});

test('filterTasks returns the tasks for each filter', () => {
  assert.deepEqual(filterTasks(tasks, 'all'), tasks);
  assert.deepEqual(filterTasks(tasks, 'active'), [tasks[1]]);
  assert.deepEqual(filterTasks(tasks, 'completed'), [tasks[0]]);
});
