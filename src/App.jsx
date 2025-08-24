import { useEffect, useRef } from "react";
import useTasks from "./hooks/useTasks";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";

export default function App() {
  const {
    tasks,
    loading,
    addTask,
    completeTask,
    page,
    pageSize,
    totalPages,
    setPage,
    setPageSize,
    // new states
    error,
    isAdding,
    completingId,
  } = useTasks();

  const addRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName;
      const inTypingField = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

      // Focus quick add with '/'
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (!inTypingField) {
          e.preventDefault();
          addRef.current?.focusInput?.();
        }
        return;
      }

      if (inTypingField) return;

      // Pagination shortcuts
      if ((e.key === 'ArrowLeft' || e.key === '[') && page > 1 && !loading) {
        e.preventDefault();
        setPage(page - 1);
      }
      if ((e.key === 'ArrowRight' || e.key === ']') && page < totalPages && !loading) {
        e.preventDefault();
        setPage(page + 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [page, totalPages, loading, setPage]);

  return (
    <div className="min-h-screen p-4 sm:p-6 flex items-start sm:items-center justify-center">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-2xl shadow-soft border border-slate-100 p-5 sm:p-8 animate-fadeIn">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent tracking-tight">
            Task Tracker
          </h1>
          <p className="text-slate-500 mt-1">Stay organized with a clean, delightful experience.</p>
        </header>

        <AddTaskModal ref={addRef} onAdd={addTask} adding={isAdding} apiError={error} />

        {error && !loading && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm" role="alert">
            {error}
          </div>
        )}

        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <label className="text-sm text-slate-600 flex items-center gap-2">
            Page size
            <select
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
              disabled={loading}
              className="ml-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-slate-700 shadow-inset focus:outline-none focus:ring-2 focus:ring-brand-300 disabled:opacity-50"
            >
              {[5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage(page - 1)}
              title="Previous (ArrowLeft or [)"
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-50 disabled:hover:bg-slate-100"
            >
              Prev
            </button>
            <span className="text-sm text-slate-500">
              {page} / {totalPages}
            </span>
            <button
              disabled={page >= totalPages || loading}
              onClick={() => setPage(page + 1)}
              title="Next (ArrowRight or ])"
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-50 disabled:hover:bg-slate-100"
            >
              Next
            </button>
          </div>
        </div>

        <TaskList tasks={tasks} loading={loading} completingId={completingId} pageSize={pageSize} onComplete={completeTask} />
      </div>
    </div>
  );
}
