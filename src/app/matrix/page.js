"use client";

import MatrixGrid from "@/components/MatrixGrid";
import MatrixPoint from "@/components/MatrixPoint";
import { getTasks } from "@/lib/taskService";

export default function MatrixPage() {
  const tasks = getTasks();

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-4">Priority Matrix</h2>

      {tasks.length === 0 && (
        <p className="text-sm text-gray-500">
          No tasks yet. Add tasks to see the matrix.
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
