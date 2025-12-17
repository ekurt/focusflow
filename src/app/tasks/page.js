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
    <div className="max-w-3xl mx-auto py-8">
      <span className="hidden">{tick}</span>

      <TaskForm onTaskAdded={() => setTick((t) => t + 1)} />

      <h2 className="text-2xl font-semibold mb-6">Tasks</h2>

      {tasks.length === 0 && (
        <div className="mt-8 rounded-lg border border-dashed p-6 text-center">
          <p className="text-gray-600">You don’t have any tasks yet.</p>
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
