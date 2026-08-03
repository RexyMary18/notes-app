import { useState } from "react";

export default function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tagsInput, setTagsInput] = useState(note.tags.join(", "));

  function handleSave() {
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    onSave(note.id, { title: title.trim(), content: content.trim(), tags });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl dark:bg-slate-800"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-semibold text-ink focus:border-accent focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Title"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="mb-3 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Write your note..."
        />
        <input
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Tags (comma separated)"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
