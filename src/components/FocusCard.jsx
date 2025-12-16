export default function FocusCard({ task }) {
  return (
    <div className="rounded-lg border p-4 bg-white shadow-sm">
      <h3 className="font-medium text-gray-900">{task.title}</h3>

      <div className="mt-2 flex gap-3 text-xs text-gray-500">
        <span>Priority: {task.priority}</span>
        <span>Impact: {task.impact}</span>
        <span>Effort: {task.effort}</span>
      </div>
    </div>
  );
}
