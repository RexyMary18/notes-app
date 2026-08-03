# Notes App

A beginner-friendly React notes manager: create, tag, search, pin, archive,
and trash notes — all persisted to `localStorage`, no backend required.
Includes a light/dark theme toggle that remembers your choice.

## Project structure

```
notes-app/
├── index.html              # Vite entry HTML
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx             # React root
    ├── App.jsx               # Top-level state + filtering + layout
    ├── index.css              # Tailwind directives
    ├── hooks/
    │   ├── useNotes.js         # All note CRUD logic + localStorage sync
    │   └── useTheme.js          # Light/dark mode state + localStorage sync
    ├── utils/
    │   └── storage.js           # localStorage read/write helpers
    └── components/
        ├── Header.jsx
        ├── Sidebar.jsx           # All notes / Pinned / Archive / Trash
        ├── SearchBar.jsx
        ├── TagFilter.jsx
        ├── NoteForm.jsx          # Create a new note
        ├── NoteList.jsx          # Grid of NoteCards
        ├── NoteCard.jsx          # Single note preview + actions
        ├── NoteModal.jsx          # Expanded view / edit modal
        └── ThemeToggle.jsx         # Light/dark toggle button
```

## How the pieces fit together

- **`useNotes` hook** is the single source of truth. It holds the `notes`
  array in state, and every time it changes, a `useEffect` writes it to
  `localStorage`. All create/update/pin/archive/trash logic lives here so
  components stay simple.
- **`App.jsx`** owns UI state (current view, search query, active tag) and
  derives `visibleNotes` with a `useMemo` filter pipeline: view → search →
  tag → sort. This is the part most worth reading closely once you're
  comfortable — it's a common, reusable pattern.
- **Components are presentational.** They receive data and callback props
  and don't talk to `localStorage` directly.

## How dark mode works

- Tailwind is configured with `darkMode: "class"` in `tailwind.config.js`,
  so every dark-mode style is a `dark:` prefixed utility class.
- `useTheme` holds the current theme, saves it to `localStorage` under
  `notes-app:theme`, and toggles a `dark` class on `<html>` via a
  `useEffect`. Tailwind's `dark:` classes only apply when that class is
  present.
- On first visit (no saved preference), it falls back to the OS-level
  `prefers-color-scheme` setting.
- A small inline script in `index.html` applies the saved theme class
  before React even loads, so the page never flashes the wrong theme on
  refresh.
- `ThemeToggle.jsx` is just a button that calls `toggleTheme()` — swap in
  a different icon or animation there if you want to customize it.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Suggested build order (if learning step by step)

1. `utils/storage.js` + `hooks/useNotes.js` — get data persistence working
   first, even with no UI, by logging to the console.
2. `NoteForm` + `NoteList` + `NoteCard` — get create + display working.
3. `SearchBar` and `TagFilter` — add filtering.
4. Pin / Archive / Trash actions on `NoteCard`, then `Sidebar` views.
5. `NoteModal` — polish with an expanded edit view last.

## Ideas to extend it

- Add `React Router` so `/archive` and `/trash` are real routes.
- Add a "last edited" timestamp shown on hover.
- Add keyboard shortcut (e.g. `Cmd+K`) to focus the search bar.
- Swap `localStorage` for an API once you're ready to add a backend.
