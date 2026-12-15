# TaskFlow

A task manager for Android and iOS, built with React Native, Expo and TypeScript. It covers the Chapter One assignment (add, complete and delete tasks with local state) and adds editing, search, filters and undo.

<p>
  <img src="docs/home-light.png" width="250" alt="Task list in the light theme" />
  <img src="docs/home-dark.png" width="250" alt="Task list in the dark theme" />
  <img src="docs/form.png" width="250" alt="New task form" />
</p>

The screenshots come from the web build at phone size.

## Features

- **Tasks:** add, edit, complete, reopen and delete. Each task has a title, an optional description, a priority, a category, a creation date and an optional due date.
- **Undo:** a deleted task can be restored for 5 seconds.
- **Dashboard:** total, active and completed counts with a progress bar.
- **Finding tasks:** search titles and descriptions, filter by status, category and priority, and sort by newest, due date or priority.
- **Themes:** light and dark. The app follows the system, and a button in the header switches it on Android and iOS.
- **Arabic and Hebrew text:** each title and description is aligned by its own language. The interface itself is in English.
- **Accessibility:** screen reader labels, roles and states, and touch targets of at least 44 points.

## Run it

You need Node.js 22.13 or later (22.x), 24.3 or later (24.x), or 26 and above.

```bash
git clone https://github.com/AbdelrhmanElswah/chapter-one-task-manager.git
cd chapter-one-task-manager
npm install
npm start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator, `i` for an iOS simulator (macOS only) or `w` for the browser.

- Expo Go must support SDK 58, and the phone must be on the same network as the computer.
- On an iPhone, Expo Go also asks you to sign in. Run `npx expo login` and use the same Expo account in the app.

## Check it

| Command                | What it does                   |
| ---------------------- | ------------------------------ |
| `npm test`             | Runs the unit and screen tests |
| `npm run typecheck`    | Checks the types               |
| `npm run lint`         | Runs ESLint                    |
| `npm run format:check` | Checks the formatting          |

The screen tests render the whole app and use it the way a person would: they fill in the form, press buttons and read the list.

## Architecture

```
App.tsx       Providers and the status bar
screens/      TasksScreen: connects state, filters and components
components/   Interface pieces. They receive data and report actions
hooks/        useTasks (tasks and undo), useColors (current theme)
lib/          Plain functions: task rules, dates, text direction, haptics
constants/    Design tokens and the priority, category and sort options
types/        Task, Filters and related types
tests/        Unit and screen tests
```

Data flows one way. `useTasks` owns the list, `TasksScreen` works out what to show, and the components call back when something is pressed.

### Why local state

The app has one screen and the assignment asks for local component state. `useTasks` keeps the list in a single `useState`, so a state library or context would add code without solving a problem. The trade-off is that tasks reset when the app closes. To keep them, only `useTasks` would need to change.

### Other decisions

- **Derived data:** the counts and the visible list are calculated from the tasks on each render, so they cannot get out of sync.
- **Rules outside React:** the functions in `lib/tasks.ts` take a list and return a new one, which makes them easy to test.
- **Due dates are `YYYY-MM-DD` text:** a due date is a calendar day, not a moment, so it does not shift between time zones.
- **No router:** there is one screen, and the form is a modal.
- **One date picker file per platform:** iOS has a calendar in a dialog, Android has a system dialog, and the web has a date input.

## Dependencies

| Package                                                               | Why it is here                                            |
| --------------------------------------------------------------------- | --------------------------------------------------------- |
| `react-native-reanimated`, `react-native-worklets`                    | List, checkbox and progress animations on Android and iOS |
| `@react-native-community/datetimepicker`                              | System date picker                                        |
| `expo-haptics`                                                        | Touch feedback                                            |
| `@react-native-vector-icons/feather`, `expo-font`                     | Icons                                                     |
| `react-native-safe-area-context`                                      | Keeps content clear of notches and system bars            |
| `expo-status-bar`, `expo-system-ui`                                   | Status bar style and dark mode support on Android         |
| `react-dom`, `react-native-web`                                       | Browser version                                           |
| `jest`, `jest-expo`, `@testing-library/react-native`, `test-renderer` | Tests                                                     |
| `eslint`, `eslint-config-expo`, `prettier`                            | Linting and formatting                                    |
| `typescript`, `@types/react`, `@types/jest`                           | Type checking                                             |

`package.json` overrides `minimatch` inside `@expo/fingerprint` to fix a security advisory. `npm audit --omit=dev` reports no vulnerabilities. A full `npm audit` still lists moderate ones inside Jest, which never ship with the app and have no compatible fix yet.

## Known limits

- Tasks are kept in memory only.
- The header theme button is hidden in the browser, which follows the system theme.
