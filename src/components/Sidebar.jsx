const VIEWS = [
  { key: "all", label: "All notes" },
  { key: "pinned", label: "Pinned" },
  { key: "archived", label: "Archive" },
  { key: "trashed", label: "Trash" },
];

export default function Sidebar({ activeView, onChangeView }) {
  return (
    <nav className="flex gap-2 border-b border-slate-200 bg-paper px-6 py-3 dark:border-slate-700 dark:bg-slate-800 md:flex-col md:border-b-0 md:border-r md:py-6">
      {VIEWS.map((view) => {
        const isActive = activeView === view.key;
        return (
          <button
            key={view.key}
            onClick={() => onChangeView(view.key)}
            className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
              isActive
                ? "bg-accent text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {view.label}
          </button>
        );
      })}
    </nav>
  );
}
