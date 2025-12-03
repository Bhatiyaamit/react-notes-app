import React, { useContext, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NoteItem({ note, onEdit, onDelete, onToggle }) {
  return (
    <li className="note-item">
      <div className="note-left">
        <div className="note-title">{note.title || "(no title)"}</div>
        <div className="note-content">{note.content}</div>
        <div className="note-meta">{note.category} • {new Date(note.createdAt).toLocaleString()}</div>
      </div>
      <div className="note-actions">
        <button onClick={() => onToggle(note.id)}>{note.pinned ? "Unpin" : "Pin"}</button>
        <button onClick={() => onEdit(note.id)}>Edit</button>
        <button onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </li>
  );
}

export default function NotesList() {
  const { state, dispatch } = useContext(NotesContext);

  const filtered = useMemo(() => {
    const s = state.search.trim().toLowerCase();
    return state.notes.filter(n => {
      if (state.category && state.category !== "All" && n.category !== state.category) return false;
      if (!s) return true;
      return (n.title || "").toLowerCase().includes(s) || (n.content || "").toLowerCase().includes(s);
    }).sort((a,b) => (b.pinned - a.pinned) || (b.createdAt - a.createdAt));
  }, [state.notes, state.search, state.category]);

  if (!filtered.length) return <p className="empty">No notes found.</p>;

  return (
    <ul className="notes-list">
      {filtered.map(n => (
        <NoteItem
          key={n.id}
          note={n}
          onEdit={(id) => { window.__editNote && window.__editNote(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onDelete={(id) => dispatch({ type: "DELETE_NOTE", payload: id })}
          onToggle={(id) => dispatch({ type: "TOGGLE_PIN", payload: id })}
        />
      ))}
    </ul>
  );
}
