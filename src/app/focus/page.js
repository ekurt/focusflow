"use client";

import { getDailyFocusTasks } from "@/lib/focusService";
import FocusCard from "@/components/FocusCard";

export default function FocusPage() {
  const focusTasks = getDailyFocusTasks();

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-2">Daily Focus</h2>

      <p className="text-sm text-gray-600 mb-6">
        Focus only on these tasks today.
      </p>

      {focusTasks.length === 0 && (
        <p className="text-gray-500">No tasks available for focus.</p>
      )}

      <div className="space-y-4">
        {focusTasks.map((task) => (
          <FocusCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
