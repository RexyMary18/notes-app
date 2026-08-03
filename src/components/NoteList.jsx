import NoteCard from "./NoteCard";

export default function NoteList({ notes, view, ...actions }) {
  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500">
        Nothing here yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} view={view} {...actions} />
      ))}
    </div>
  );
}
