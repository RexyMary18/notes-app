export default function TagFilter({ allTags, activeTag, onSelectTag }) {
  if (allTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectTag(null)}
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          activeTag === null
            ? "bg-ink text-white dark:bg-slate-100 dark:text-slate-900"
            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        }`}
      >
        All tags
      </button>
      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelectTag(tag)}
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            activeTag === tag
              ? "bg-ink text-white dark:bg-slate-100 dark:text-slate-900"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          }`}
        >
          #{tag}
        </button>
      ))}
    </div>
  );
}
