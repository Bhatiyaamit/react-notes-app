# react-notes-app

A simple Note-taking app built with React using **useReducer** for state and **useEffect** for localStorage persistence.

## Features
- Create, edit, delete notes
- Search notes by title/content
- Filter notes by category
- Pin/unpin notes (pinned appear first)
- Notes persist in localStorage

## Run
1. Install:
   ```
   npm install
   ```
2. Start dev server:
   ```
   npm run dev
   ```

## How it works (short)
- Global store is provided by `NotesContext` (uses `useReducer`).
- `NotesProvider` loads notes from localStorage on mount and saves when notes change.
- Components dispatch actions like `ADD_NOTE`, `EDIT_NOTE`, `DELETE_NOTE`, `SET_SEARCH`, `SET_CATEGORY`.

## Next improvements
- Add rich-text editor
- Add sync with backend
- Add tags and multiple filters
