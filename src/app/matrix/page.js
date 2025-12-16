"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/lib/taskService";
import MatrixGrid from "@/components/MatrixGrid";
import MatrixPoint from "@/components/MatrixPoint";
import { useMounted } from "@/lib/useMounted";

export default function MatrixPage() {
  const mounted = useMounted();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (mounted) {
      setTasks(getTasks());
    }
  }, [mounted]);

  if (!mounted) {
    return null; // 👈 hydration safe
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-4">Priority Matrix</h2>

      <MatrixGrid>
        {tasks.map((task) => (
          <MatrixPoint key={task.id} task={task} />
        ))}
      </MatrixGrid>
    </div>
  );
}
