import React, { createContext, useReducer, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export const NotesContext = createContext();

const LOCAL_KEY = "react-notes-app.v1";

const initialState = {
  notes: [], // { id, title, content, category, createdAt, pinned }
  search: "",
  category: "All"
};

function notesReducer(state, action) {
  switch (action.type) {
    case "SET_NOTES":
      return { ...state, notes: action.payload || [] };
    case "ADD_NOTE": {
      const note = { id: uuidv4(), createdAt: Date.now(), pinned: false, ...action.payload };
      return { ...state, notes: [note, ...state.notes] };
    }
    case "EDIT_NOTE": {
      const { id, data } = action.payload;
      return {
        ...state,
        notes: state.notes.map(n => n.id === id ? { ...n, ...data } : n)
      };
    }
    case "DELETE_NOTE":
      return { ...state, notes: state.notes.filter(n => n.id !== action.payload) };
    case "CLEAR_ALL":
      return { ...state, notes: [] };
    case "TOGGLE_PIN":
      return { ...state, notes: state.notes.map(n => n.id === action.payload ? { ...n, pinned: !n.pinned } : n) };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    default:
      return state;
  }
}

export function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(notesReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) {
        dispatch({ type: "SET_NOTES", payload: JSON.parse(raw) });
      }
    } catch (e) {
      console.error("Failed to load notes", e);
    }
  }, []);

  // Persist notes to localStorage whenever notes change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(state.notes));
    } catch (e) {
      console.error("Failed to save notes", e);
    }
  }, [state.notes]);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
}
