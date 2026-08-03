# Notes App 📝

A simple notes-taking app built with React. You can add notes, tag them,
search through them, pin the important ones, archive stuff you don't need
right now, and move things to trash before deleting them for good.

Also has a light/dark mode toggle 🌗

## Features

- Add, edit, and delete notes
- Tag notes and filter by tag
- Search notes by title or content
- Pin important notes to the top
- Archive notes you want to keep but don't need to see daily
- Trash notes before permanently deleting (with restore option)
- Light and dark theme, remembers your choice
- All data saved in the browser (localStorage) — no backend needed

## Tech used

- React (with hooks — useState, useEffect, useMemo)
- Vite
- Tailwind CSS

## How to run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Project structure

```
src/
├── App.jsx              # Main app, handles filtering/search logic
├── hooks/
│   ├── useNotes.js       # All the note logic (add/edit/delete/pin/archive)
│   └── useTheme.js        # Light/dark mode logic
├── utils/
│   └── storage.js          # Save/load notes from localStorage
└── components/
    ├── NoteForm.jsx
    ├── NoteList.jsx
    ├── NoteCard.jsx
    ├── NoteModal.jsx
    ├── SearchBar.jsx
    ├── TagFilter.jsx
    ├── Sidebar.jsx
    ├── Header.jsx
    └── ThemeToggle.jsx
```

## What I learned building this

This was my first time working with React hooks in a real project. The
trickiest part to understand was the `useNotes` hook — figuring out why
you use `setNotes(prev => ...)` instead of just updating the array
directly, and how the `useEffect` keeps localStorage in sync automatically
whenever the notes change.

## Possible improvements

- Add routing (React Router) so archive/trash have their own URLs
- Add a "last edited" timestamp
- Move from localStorage to a real backend