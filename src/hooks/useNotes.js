import { useEffect, useState } from "react";
import { loadNotes, saveNotes } from "../utils/storage";

// A note looks like:
// {
//   id: string,
//   title: string,
//   content: string,
//   tags: string[],
//   pinned: boolean,
//   archived: boolean,
//   trashed: boolean,
//   createdAt: number,
// }

export function useNotes() {
  const [notes, setNotes] = useState(() => loadNotes());

  // Persist to localStorage any time notes change.
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  function addNote({ title, content, tags }) {
    const newNote = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags,
      pinned: false,
      archived: false,
      trashed: false,
      createdAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  }

  function updateNote(id, updates) {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
    );
  }

  function togglePin(id) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  }

  function archiveNote(id) {
    updateNote(id, { archived: true, pinned: false });
  }

  function unarchiveNote(id) {
    updateNote(id, { archived: false });
  }

  function trashNote(id) {
    updateNote(id, { trashed: true, pinned: false, archived: false });
  }

  function restoreNote(id) {
    updateNote(id, { trashed: false });
  }

  function deleteForever(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return {
    notes,
    addNote,
    updateNote,
    togglePin,
    archiveNote,
    unarchiveNote,
    trashNote,
    restoreNote,
    deleteForever,
  };
}
