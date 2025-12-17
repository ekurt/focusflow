"use client";

import { useState } from "react";
import { getTasks } from "@/lib/taskService";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";
import { useMounted } from "@/lib/useMounted";

export default function TasksPage() {
  const mounted = useMounted();
  const [tick, setTick] = useState(0);

  if (!mounted) return null;

  const tasks = getTasks();

  return (
    <div className="max-w-5xl mx-auto py-8">
      <span className="hidden">{tick}</span>

      <h1 className="text-3xl font-semibold tracking-tight mb-2">Tasks</h1>

      <p className="text-sm text-gray-600 mb-8 max-w-2xl">
        Capture everything you need to do, assign impact and effort, and let
        FocusFlow calculate what truly deserves your attention.
      </p>

      <TaskForm onTaskAdded={() => setTick((t) => t + 1)} />

      {tasks.length === 0 && (
        <div className="mt-8 rounded-lg border border-dashed p-6 text-center">
          <p className="text-gray-600">
            You don’t have any tasks yet. Start by adding something meaningful
            to focus on.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onChange={() => setTick((t) => t + 1)}
          />
        ))}
      </div>
    </div>
  );
}
