import DateTimePicker from '@react-native-community/datetimepicker';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Appearance, Keyboard } from 'react-native';

import App from '../App';
import { UNDO_DURATION_MS } from '../hooks/useTasks';

jest.mock('@react-native-community/datetimepicker', () => ({
  __esModule: true,
  default: jest.fn(() => null),
}));

const press = (role: string, name: string) => fireEvent.press(screen.getByRole(role, { name }));

async function addTask(title: string, options: string[] = []) {
  await press('button', 'New task');
  await fireEvent.changeText(screen.getByLabelText('Title'), title);
  for (const option of options) await press('radio', option);
  await press('button', 'Add task');
}

const taskNames = () =>
  screen.queryAllByRole('checkbox').map((checkbox) => checkbox.props.accessibilityLabel);

beforeEach(async () => {
  jest.useFakeTimers();
  await render(<App />);
});

afterEach(() => {
  jest.useRealTimers();
});

it('starts empty and without filters', () => {
  expect(screen.getByText('Plan your day')).toBeTruthy();
  expect(screen.queryByLabelText('Search tasks')).toBeNull();
});

it('adds a task with its priority, category and due date', async () => {
  await addTask('Ship release', ['High', 'Work', 'Today']);
  expect(taskNames()).toEqual(['Ship release']);
  expect(
    screen.getByRole('button', { name: 'Edit Ship release, High priority, Work, Due Today' }),
  ).toBeTruthy();
  expect(screen.getByText('0 of 1 completed')).toBeTruthy();
});

it('shows an error for a blank title and adds nothing', async () => {
  await addTask('   ');
  expect(screen.getByText('Enter a title for this task.')).toBeTruthy();
  await press('button', 'Cancel');
  expect(taskNames()).toEqual([]);
});

it('adds one task when the button is pressed twice', async () => {
  await press('button', 'New task');
  await fireEvent.changeText(screen.getByLabelText('Title'), 'Once');
  const button = screen.getByRole('button', { name: 'Add task' });
  await act(async () => {
    fireEvent.press(button);
    fireEvent.press(button);
  });
  expect(taskNames()).toEqual(['Once']);
});

it('completes and reopens a task', async () => {
  await addTask('Read');
  await press('checkbox', 'Read');
  expect(screen.getByRole('checkbox', { name: 'Read' })).toBeChecked();
  expect(screen.getByText('100%')).toBeTruthy();
  await press('checkbox', 'Read');
  expect(screen.getByRole('checkbox', { name: 'Read' })).not.toBeChecked();
});

it('edits a task, and keeps it unchanged on cancel', async () => {
  await addTask('Draft', ['High']);
  await press('button', 'Edit Draft, High priority, Personal');
  expect(screen.getByLabelText('Title').props.value).toBe('Draft');
  await fireEvent.changeText(screen.getByLabelText('Title'), 'Ignored');
  await press('button', 'Cancel');
  expect(taskNames()).toEqual(['Draft']);

  await press('button', 'Edit Draft, High priority, Personal');
  await fireEvent.changeText(screen.getByLabelText('Title'), 'Final');
  await press('button', 'Save');
  expect(taskNames()).toEqual(['Final']);
});

it('brings a deleted task back with Undo', async () => {
  await addTask('First');
  await addTask('Second');
  await press('button', 'Delete First');
  expect(taskNames()).toEqual(['Second']);
  await press('button', 'Undo delete');
  expect(taskNames()).toEqual(['Second', 'First']);
  expect(screen.queryByRole('button', { name: 'Undo delete' })).toBeNull();
});

it('restarts the Undo time for each delete, then hides it', async () => {
  await addTask('First');
  await addTask('Second');
  await press('button', 'Delete First');
  await act(async () => jest.advanceTimersByTime(UNDO_DURATION_MS - 1000));
  await press('button', 'Delete Second');
  await act(async () => jest.advanceTimersByTime(UNDO_DURATION_MS - 1000));
  expect(screen.getByRole('button', { name: 'Undo delete' })).toBeTruthy();
  await act(async () => jest.advanceTimersByTime(1000));
  expect(screen.queryByRole('button', { name: 'Undo delete' })).toBeNull();
  expect(taskNames()).toEqual([]);
});

it('searches, shows the empty result and clears it', async () => {
  await addTask('Buy milk');
  await addTask('Call bank');
  await fireEvent.changeText(screen.getByLabelText('Search tasks'), 'milk');
  expect(taskNames()).toEqual(['Buy milk']);
  await fireEvent.changeText(screen.getByLabelText('Search tasks'), 'zzz');
  expect(screen.getByText('No matching tasks')).toBeTruthy();
  await press('button', 'Clear filters');
  expect(taskNames()).toEqual(['Call bank', 'Buy milk']);
});

it('filters by category, priority and status, and changes the sort order', async () => {
  await addTask('Urgent', ['High', 'Work']);
  await addTask('Later', ['Low', 'Learning']);
  expect(taskNames()).toEqual(['Later', 'Urgent']);

  await press('button', 'Sort: Newest');
  await press('button', 'Sort: Due date');
  expect(taskNames()).toEqual(['Urgent', 'Later']);

  await press('button', 'Category: Learning');
  expect(taskNames()).toEqual(['Later']);
  await press('button', 'Category: Learning');
  await press('button', 'Priority: High');
  expect(taskNames()).toEqual(['Urgent']);
  await press('button', 'Priority: High');
  await press('tab', 'Completed');
  expect(screen.getByText('Nothing completed yet')).toBeTruthy();
});

it('clears the filters after adding, so the new task is visible', async () => {
  await addTask('Old');
  await press('tab', 'Completed');
  await addTask('New');
  expect(taskNames()).toEqual(['New', 'Old']);
});

it('sets a due date from the calendar, and keeps it on cancel', async () => {
  const dismissKeyboard = jest.spyOn(Keyboard, 'dismiss');
  const chooseDay = (date: Date) => {
    const { onValueChange } = jest.mocked(DateTimePicker).mock.lastCall![0];
    return act(async () => onValueChange!({ nativeEvent: { timestamp: 0, utcOffset: 0 } }, date));
  };
  await press('button', 'New task');
  await press('radio', 'Pick a date');
  expect(dismissKeyboard).toHaveBeenCalled();
  await chooseDay(new Date(2030, 0, 5));
  await press('button', 'Done');
  expect(screen.getByRole('radio', { name: 'Jan 5, 2030' })).toBeChecked();
  expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();

  await press('radio', 'Jan 5, 2030');
  await chooseDay(new Date(2031, 5, 1));
  await press('button', 'Cancel date');
  expect(screen.getByRole('radio', { name: 'Jan 5, 2030' })).toBeChecked();

  await press('radio', 'No date');
  expect(screen.getByRole('radio', { name: 'Pick a date' })).not.toBeChecked();
});

it('switches the theme', async () => {
  const setColorScheme = jest.spyOn(Appearance, 'setColorScheme').mockImplementation(() => {});
  await press('button', 'Use dark theme');
  expect(setColorScheme).toHaveBeenCalledWith('dark');
});
