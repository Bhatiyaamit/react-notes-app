import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

export default function CategoryFilter() {
  const { state, dispatch } = useContext(NotesContext);
  const categories = ["All", "General", "Work", "Personal", "Study"];
  return (
    <select value={state.category} onChange={e => dispatch({ type: "SET_CATEGORY", payload: e.target.value })}>
      {categories.map(c => <option key={c}>{c}</option>)}
    </select>
  );
}
