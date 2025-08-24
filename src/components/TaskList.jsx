import TaskItem from "./TaskItem";

export default function TaskList({ tasks, loading = false, completingId = null, pageSize = 5, onComplete }) {
  return (
    <div className="overflow-y-auto max-h-96 border rounded-lg p-2 bg-white/60" aria-busy={loading}>
      {loading ? (
        <ul className="divide-y divide-slate-100">
          {Array.from({ length: pageSize }).map((_, i) => (
            <li key={i} className="p-3">
              <div className="h-4 w-1/2 skeleton" />
            </li>
          ))}
        </ul>
      ) : tasks?.length ? (
        <ul role="list" className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                onComplete={onComplete}
                isCompleting={completingId === task.id}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-slate-500">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden className="mb-2 opacity-70">
            <path d="M8 7h8M8 11h5M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14l-4-3-4 3-4-3-4 3V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="text-sm">No tasks yet. Add your first task above.</p>
        </div>
      )}
    </div>
  );
}
