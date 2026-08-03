export default function NoteCard({
  note,
  view,
  onOpen,
  onTogglePin,
  onArchive,
  onUnarchive,
  onTrash,
  onRestore,
  onDeleteForever,
}) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:shadow-slate-900/50">
      <div onClick={() => onOpen(note)} className="cursor-pointer">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-ink line-clamp-1 dark:text-slate-100">
            {note.title || "Untitled"}
          </h3>
          {note.pinned && <span className="text-pin">📌</span>}
        </div>
        <p className="mb-3 text-sm text-slate-600 line-clamp-3 dark:text-slate-300">
          {note.content || "No content"}
        </p>
        {note.tags.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 dark:bg-slate-700 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-100 pt-2 text-xs dark:border-slate-700">
        {view !== "trashed" && (
          <>
            <button
              onClick={() => onTogglePin(note.id)}
              className="text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-slate-100"
            >
              {note.pinned ? "Unpin" : "Pin"}
            </button>
            {note.archived ? (
              <button
                onClick={() => onUnarchive(note.id)}
                className="text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-slate-100"
              >
                Unarchive
              </button>
            ) : (
              <button
                onClick={() => onArchive(note.id)}
                className="text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-slate-100"
              >
                Archive
              </button>
            )}
            <button
              onClick={() => onTrash(note.id)}
              className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              Trash
            </button>
          </>
        )}

        {view === "trashed" && (
          <>
            <button
              onClick={() => onRestore(note.id)}
              className="text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-slate-100"
            >
              Restore
            </button>
            <button
              onClick={() => onDeleteForever(note.id)}
              className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              Delete forever
            </button>
          </>
        )}
      </div>
    </div>
  );
}
