export default function FocusTask({ task }) {
  return (
    <div className="rounded-lg border p-3 bg-gray-50">
      <p className="font-medium">{task.title}</p>
      <p className="text-sm text-gray-500">Priority: {task.priority}</p>
    </div>
  );
}
