// Small wrapper around localStorage so the rest of the app
// never has to think about JSON.stringify / JSON.parse or key names.

const STORAGE_KEY = "notes-app:notes";

export function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to load notes from localStorage", err);
    return [];
  }
}

export function saveNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error("Failed to save notes to localStorage", err);
  }
}
