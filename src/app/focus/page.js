"use client";

import { getTasks } from "@/lib/taskService";
import { getDailyFocusTasks } from "@/lib/focusService";
import { useMounted } from "@/lib/useMounted";
import FocusCard from "@/components/FocusCard";

export default function FocusPage() {
  const mounted = useMounted();

  if (!mounted) {
    return null;
  }

  const tasks = getTasks();
  const focusTasks = getDailyFocusTasks(tasks);

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">
        Daily Focus
      </h1>

      <p className="text-sm text-gray-600 mb-8 max-w-2xl">
        Focus only on these tasks today.
      </p>

      {focusTasks.length === 0 && (
        <p className="text-gray-500">
          You’re clear for today. Add tasks to define what truly matters.
        </p>
      )}

      <div className="space-y-4">
        {focusTasks.map((task) => (
          <FocusCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
