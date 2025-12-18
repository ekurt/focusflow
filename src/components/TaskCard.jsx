"use client";

import { updateTask, deleteTask } from "@/lib/taskService";

export default function TaskCard({ task, onChange }) {
  const isDone = task.status === "done";

  function toggleStatus() {
    updateTask(task.id, {
      status: isDone ? "planned" : "done",
    });
    onChange?.();
  }

  function handleDelete() {
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    deleteTask(task.id);
    onChange?.();
  }

  return (
    <div
      className="
        group rounded-xl border border-gray-200 bg-white p-4
        transition-shadow hover:shadow-sm
      "
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={isDone}
          onChange={toggleStatus}
          className="mt-1 h-4 w-4"
        />

        <div className="flex-1">
          <p
            className={`font-medium ${
              isDone ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {task.title}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Impact: {task.impact} · Effort: {task.effort} · Priority:{" "}
            {task.priority}
          </p>
        </div>

        <button
          onClick={handleDelete}
          className="text-gray-400 transition cursor-pointer opacity-100 
          md:opacity-0 md:group-hover:opacity-100 hover:text-red-500"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
