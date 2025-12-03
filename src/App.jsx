import React from "react";
import { NotesProvider } from "./context/NotesContext";
import NoteEditor from "./components/NoteEditor";
import NotesList from "./components/NotesList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

export default function App() {
  return (
    <NotesProvider>
      <div className="container">
        <h1>Notes App</h1>
        <div className="top-row">
          <SearchBar />
          <CategoryFilter />
        </div>
        <NoteEditor />
        <NotesList />
      </div>
    </NotesProvider>
  );
}
