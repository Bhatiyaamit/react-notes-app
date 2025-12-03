import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

export default function SearchBar() {
  const { state, dispatch } = useContext(NotesContext);
  return (
    <input
      className="search"
      placeholder="Search notes..."
      value={state.search}
      onChange={e => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
    />
  );
}
