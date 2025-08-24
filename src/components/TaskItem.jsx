export default function TaskItem({ task, onComplete }) {
    return (
      <div className="flex justify-between items-center p-2 border-b hover:bg-gray-50">
        <span className={task.isCompleted ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>
        {!task.isCompleted && (
          <button
            onClick={() => onComplete(task.id)}
            className="text-green-600 hover:text-green-800 font-bold"
          >
            Complete
          </button>
        )}
      </div>
    );
}
