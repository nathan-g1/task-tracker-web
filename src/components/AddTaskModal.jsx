import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";

const AddTaskModal = ({ onAdd, adding = false, apiError = null }, ref) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useImperativeHandle(ref, () => ({
    focusInput: () => inputRef.current?.focus(),
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");
    try {
      await onAdd(title.trim());
      setTitle("");
      inputRef.current?.focus();
    } catch (_) {
      console.log("Add task failed", _);
    }
  };

  const onKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} onKeyDown={onKeyDown} className="flex flex-col gap-2 mb-4 animate-slideUp">
      <div>
        <input
          ref={inputRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Quick add a task and hit Enter"
          disabled={adding}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-inset focus:outline-none focus:ring-2 focus:ring-brand-300 disabled:opacity-50"
          aria-label="Task title"
        />
        {(error || apiError) && (
          <p className="mt-1 text-sm text-red-600">{error || apiError}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={adding}
          className="inline-flex items-center justify-center rounded-lg bg-brand-600 text-white px-4 py-2 font-medium hover:bg-brand-700 disabled:opacity-50 disabled:hover:bg-brand-600 shadow-soft"
        >
          {adding ? "Adding…" : "Add Task"}
        </button>
        <span className="text-xs text-slate-500">Press Enter or Cmd/Ctrl+Enter</span>
      </div>
    </form>
  );
};

export default forwardRef(AddTaskModal);
