"use client";

import { useState } from "react";
import { addTask } from "@/lib/taskService";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [impact, setImpact] = useState(3);
  const [effort, setEffort] = useState(3);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title,
      impact: Number(impact),
      effort: Number(effort),
    });

    setTitle("");
    onTaskAdded?.();
  }

  return (
    <form
      className="mb-6 p-4 border rounded-lg bg-gray-50"
      onSubmit={handleSubmit}
    >
      <h3 className="font-medium mb-3">New Task</h3>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 px-3 py-2 border rounded"
      />

      <div className="flex gap-4 mb-4">
        <label className="text-sm">
          Impact
          <input
            type="range"
            min="1"
            max="5"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            className="block"
          />
        </label>

        <label className="text-sm">
          Effort
          <input
            type="range"
            min="1"
            max="5"
            value={effort}
            onChange={(e) => setEffort(e.target.value)}
            className="block"
          />
        </label>
      </div>

      <button
        disabled={!title.trim()}
        className="bg-black disabled:bg-gray-400 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>
    </form>
  );
}
