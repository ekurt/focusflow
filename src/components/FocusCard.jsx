export default function FocusCard({ task }) {
  return (
    <div
      className="
        rounded-xl border border-gray-200 bg-white p-4
        hover:shadow-sm transition
      "
    >
      <p className="font-medium text-gray-900">{task.title}</p>

      <p className="mt-1 flex gap-3 text-sm text-gray-500">
        <span>Priority: {task.priority}</span>
        <span>Impact: {task.impact}</span>
        <span>Effort: {task.effort}</span>
      </p>
    </div>
  );
}
