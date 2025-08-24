import useTasks from "./hooks/useTasks";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";

export default function App() {
  const { tasks, loading, addTask, completeTask, page, pageSize, totalPages, setPage, setPageSize } = useTasks();

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow-md">
      <h1 className="text-2xl font-bold mb-4">Task Tracker</h1>

      <AddTaskModal onAdd={addTask} />

      <div className="mb-2 flex justify-between items-center">
        <label>
          Page size:
          <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))} className="ml-2 border rounded p-1">
            {[5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <div className="flex gap-2">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-2 py-1 bg-gray-200 rounded">Prev</button>
          <span>{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-2 py-1 bg-gray-200 rounded">Next</button>
        </div>
      </div>

      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} onComplete={completeTask} />}
    </div>
  );
}
