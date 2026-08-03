import { useMemo, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import TagFilter from "./components/TagFilter";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import NoteModal from "./components/NoteModal";
import ThemeToggle from "./components/ThemeToggle";
import { useNotes } from "./hooks/useNotes";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    notes,
    addNote,
    updateNote,
    togglePin,
    archiveNote,
    unarchiveNote,
    trashNote,
    restoreNote,
    deleteForever,
  } = useNotes();

  const [view, setView] = useState("all"); // all | pinned | archived | trashed
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState(null);
  const [openNote, setOpenNote] = useState(null);

  // Every tag currently in use, for the tag filter bar.
  const allTags = useMemo(() => {
    const tagSet = new Set();
    notes.forEach((note) => note.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [notes]);

  // Apply view -> search -> tag filters, in that order.
  const visibleNotes = useMemo(() => {
    let result = notes;

    if (view === "trashed") {
      result = result.filter((n) => n.trashed);
    } else {
      result = result.filter((n) => !n.trashed);
      if (view === "archived") {
        result = result.filter((n) => n.archived);
      } else {
        // "all" and "pinned" views hide archived notes from the main list.
        result = result.filter((n) => !n.archived);
        if (view === "pinned") {
          result = result.filter((n) => n.pinned);
        }
      }
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }

    if (activeTag) {
      result = result.filter((n) => n.tags.includes(activeTag));
    }

    // Pinned notes float to the top within "all".
    return [...result].sort((a, b) => {
      if (view === "all" && a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }
      return b.createdAt - a.createdAt;
    });
  }, [notes, view, query, activeTag]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header rightSlot={<ThemeToggle theme={theme} onToggle={toggleTheme} />} />
      <div className="flex flex-col md:flex-row">
        <Sidebar activeView={view} onChangeView={setView} />

        <main className="flex-1 space-y-6 p-6 dark:text-slate-100">
          {view === "all" && <NoteForm onAddNote={addNote} />}

          <div className="space-y-3">
            <SearchBar value={query} onChange={setQuery} />
            <TagFilter
              allTags={allTags}
              activeTag={activeTag}
              onSelectTag={setActiveTag}
            />
          </div>

          <NoteList
            notes={visibleNotes}
            view={view}
            onOpen={setOpenNote}
            onTogglePin={togglePin}
            onArchive={archiveNote}
            onUnarchive={unarchiveNote}
            onTrash={trashNote}
            onRestore={restoreNote}
            onDeleteForever={deleteForever}
          />
        </main>
      </div>

      {openNote && (
        <NoteModal
          note={openNote}
          onClose={() => setOpenNote(null)}
          onSave={updateNote}
        />
      )}
    </div>
  );
}
