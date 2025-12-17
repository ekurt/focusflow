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
    <div className="flex items-center gap-3 rounded-lg border p-4 bg-white">
      <input
        type="checkbox"
        checked={isDone}
        onChange={toggleStatus}
        className="h-4 w-4"
      />

      <div className="flex-1">
        <p
          className={`font-medium ${
            isDone ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </p>

        <p className="text-sm text-gray-500">
          Impact: {task.impact} · Effort: {task.effort} · Priority:{" "}
          {task.priority}
        </p>
      </div>

      <button
        onClick={handleDelete}
        className="text-red-500 hover:text-red-700"
        title="Delete task"
      >
        🗑️
      </button>
    </div>
  );
}
