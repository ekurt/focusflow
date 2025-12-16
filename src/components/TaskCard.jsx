export default function TaskCard({ task }) {
  const priorityColor =
    task.priority >= 2
      ? "bg-green-100 text-green-800"
      : task.priority >= 1
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-800";

  return (
    <div className="rounded-lg border p-4 bg-white shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">{task.title}</h3>

        <span className={`text-xs px-2 py-1 rounded ${priorityColor}`}>
          Priority {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-2 text-sm text-gray-600">{task.description}</p>
      )}

      <div className="mt-3 flex gap-3 text-xs text-gray-500">
        <span>Impact: {task.impact}</span>
        <span>Effort: {task.effort}</span>
      </div>
    </div>
  );
}
