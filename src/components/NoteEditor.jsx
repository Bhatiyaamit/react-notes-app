import React, { useState, useContext, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

export default function NoteEditor() {
  const { dispatch, state } = useContext(NotesContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [editingId, setEditingId] = useState(null);

  // If editing, populate fields
  useEffect(() => {
    if (editingId) {
      const note = state.notes.find(n => n.id === editingId);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setCategory(note.category || "General");
      }
    }
  }, [editingId, state.notes]);

  const submit = () => {
    if (!title.trim() && !content.trim()) return;
    const payload = { title: title.trim(), content: content.trim(), category };
    if (editingId) {
      dispatch({ type: "EDIT_NOTE", payload: { id: editingId, data: payload } });
      setEditingId(null);
    } else {
      dispatch({ type: "ADD_NOTE", payload });
    }
    setTitle("");
    setContent("");
    setCategory("General");
  };

  // Expose a simple editing API via global window for demo (so user can click edit in list)
  useEffect(() => {
    window.__editNote = (id) => setEditingId(id);
  }, []);

  return (
    <div className="card editor">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write your note..." />
      <div className="row">
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>General</option>
          <option>Work</option>
          <option>Personal</option>
          <option>Study</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={submit}>{editingId ? "Save" : "Add Note"}</button>
          <button onClick={() => { setTitle(''); setContent(''); setCategory('General'); setEditingId(null); }}>Clear</button>
        </div>
      </div>
    </div>
  );
}
