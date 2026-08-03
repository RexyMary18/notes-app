export default function Header({ rightSlot }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-paper px-6 py-4 dark:border-slate-700 dark:bg-slate-800">
      <div>
        <h1 className="text-2xl font-semibold text-ink dark:text-slate-100">
          Notes
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Everything you jot down, kept and organized right in this browser.
        </p>
      </div>
      {rightSlot}
    </header>
  );
}
