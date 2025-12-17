"use client";

import MatrixGrid from "@/components/MatrixGrid";
import MatrixPoint from "@/components/MatrixPoint";
import { getTasks } from "@/lib/taskService";
import { useMounted } from "@/lib/useMounted";
import { useState } from "react";

export default function MatrixPage() {
  const mounted = useMounted();
  const [tick, setTick] = useState(0);

  if (!mounted) {
    return null;
  }

  const tasks = getTasks();

  return (
    <div className="max-w-5xl mx-auto py-8">
      <span className="hidden">{tick}</span>

      <h1 className="text-3xl font-semibold tracking-tight mb-2">
        Priority Matrix
      </h1>

      <p className="text-sm text-gray-600 mb-8">
        Visualize your tasks based on impact and effort to quickly identify what
        to focus on and what to avoid.
      </p>

      {tasks.length === 0 && (
        <p className="text-sm text-gray-500 mb-4">
          Add tasks to visualize your priorities.
        </p>
      )}

      <MatrixGrid>
        {tasks.map((task) => (
          <MatrixPoint key={task.id} task={task} />
        ))}
      </MatrixGrid>
    </div>
  );
}
