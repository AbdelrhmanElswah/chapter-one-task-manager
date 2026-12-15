# Task Manager

A small task manager built with React Native, Expo and TypeScript. Add tasks, mark them as completed and delete them.

<p>
  <img src="docs/light.png" width="260" alt="Task list in light mode" />
  <img src="docs/dark.png" width="260" alt="Task list in dark mode" />
</p>

## Features

- Add a task from the button or the keyboard. Blank tasks are ignored.
- Tap a task to complete it, and tap again to undo.
- Delete a task.
- Filter by All, Active or Completed.
- See the completed count and a progress bar.
- Light and dark mode, following the system setting.

Tasks are kept in local component state, so they reset when the app restarts.

## Run it

You need Node.js 22.18 or later (22.x), 24.3 or later (24.x), or 26 and above.

```bash
git clone https://github.com/AbdelrhmanElswah/chapter-one-task-manager.git
cd chapter-one-task-manager
npm install
npm start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator, `i` for an iOS simulator (macOS only) or `w` for the browser.

## Check it

```bash
npm test
npm run typecheck
```

## Structure

```
App.tsx       Screen layout and the selected filter
components/   TaskInput, TaskItem, TaskStats, TaskFilters
hooks/        useTasks (task state), useColors (current theme)
lib/          Pure functions that add, toggle, delete and filter tasks
types/        Task and TaskFilter
constants/    Light and dark colors
tests/        Unit tests for lib/
```

## Design decisions

- **State:** `useTasks` holds the list in one `useState`. The app has a single screen, so a state library or context would add code without a benefit.
- **Derived data:** counts, progress and the filtered list are calculated from the tasks on each render, so they cannot get out of sync.
- **Logic outside React:** the functions in `lib/` take a list and return a new one, so they are tested with Node's built-in test runner and no extra packages.
- **No router:** there is nowhere to navigate to. Expo Router would be the next step if a second screen is added.
