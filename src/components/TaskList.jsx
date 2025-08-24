import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onComplete }) {
  return (
    <div className="overflow-y-auto max-h-96 border rounded p-2">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onComplete={onComplete} />
      ))}
    </div>
  );
}
