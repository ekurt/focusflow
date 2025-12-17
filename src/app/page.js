"use client";

import { getTasks } from "@/lib/taskService";
import { useMounted } from "@/lib/useMounted";
import { useState } from "react";
import StatCard from "@/components/StatCard";
import FocusTask from "@/components/FocusTask";

export default function DashboardPage() {
  const mounted = useMounted();
  const [tick, setTick] = useState(0);

  if (!mounted) {
    return null;
  }

  const tasks = getTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const planned = total - completed;

  const focusTasks = [...tasks]
    .filter((t) => t.status === "planned")
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8">
      <span className="hidden">{tick}</span>

      <h1 className="text-3xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Tasks" value={total} />
        <StatCard label="Planned" value={planned} />
        <StatCard label="Completed" value={completed} />
      </div>

      <div>
        <h2 className="text-xl font-medium mb-4">Today’s Focus</h2>

        <p className="text-sm text-gray-600 mb-4">
          These are the tasks that deserve your attention today.
        </p>

        {focusTasks.length === 0 ? (
          <p className="text-gray-500">
            No planned tasks. You’re all caught up 🎉
          </p>
        ) : (
          <div className="space-y-3">
            {focusTasks.map((task) => (
              <FocusTask key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
