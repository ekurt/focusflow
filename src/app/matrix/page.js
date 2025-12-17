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
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-4">Priority Matrix</h2>
      <span className="hidden">{tick}</span>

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
