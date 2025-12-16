export default function MatrixTooltip({ task }) {
  return (
    <div className="absolute z-20 -top-2 left-4 w-56 rounded-lg border bg-white p-3 shadow-lg">
      <h4 className="font-medium text-sm text-gray-900">{task.title}</h4>

      <p className="mt-1 text-xs text-gray-600">Priority: {task.priority}</p>

      <div className="mt-2 flex gap-3 text-xs text-gray-500">
        <span>Impact: {task.impact}</span>
        <span>Effort: {task.effort}</span>
      </div>
    </div>
  );
}
