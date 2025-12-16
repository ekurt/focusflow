"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/lib/taskService";
import MatrixGrid from "@/components/MatrixGrid";
import MatrixPoint from "@/components/MatrixPoint";

export default function MatrixPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-4">Priority Matrix</h2>

      <p className="text-sm text-gray-600 mb-6">
        Focus on high impact, low effort tasks first.
      </p>

      <MatrixGrid>
        {tasks.map((task) => (
          <MatrixPoint key={task.id} task={task} />
        ))}
      </MatrixGrid>
      <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-gray-600">
        <p>
          <strong>Top-left:</strong> High impact, low effort → Do first
        </p>
        <p>
          <strong>Bottom-right:</strong> Low impact, high effort → Avoid
        </p>
      </div>
    </div>
  );
}
