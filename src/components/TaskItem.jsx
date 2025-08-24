export default function TaskItem({ task, onComplete, isCompleting = false }) {
  return (
    <div className="flex justify-between items-center p-3 hover:bg-slate-50/70 transition-colors animate-slideUp">
      <span className={task.isCompleted ? "line-through text-slate-400" : "text-slate-800"}>
        {task.title}
      </span>
      {!task.isCompleted ? (
        <button
          onClick={() => onComplete(task.id)}
          disabled={isCompleting}
          aria-busy={isCompleting}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 text-white text-sm px-3 py-1.5 font-medium hover:bg-emerald-700 disabled:opacity-60 disabled:hover:bg-emerald-600"
        >
          {isCompleting && (
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" d="M4 12a8 8 0 0 1 8-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          )}
          {isCompleting ? "Completing" : "Complete"}
        </button>
      ) : (
        <span className="inline-flex items-center text-emerald-600 text-sm font-medium">
          <svg className="h-5 w-5 mr-1 animate-check" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Done
        </span>
      )}
    </div>
  );
}
