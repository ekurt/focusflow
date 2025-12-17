"use client";

import { getTasks } from "@/lib/taskService";
import { getWeeklyStats } from "@/lib/reviewService";
import { useMounted } from "@/lib/useMounted";
import StatCard from "@/components/StatCard";

export default function ReviewPage() {
  const mounted = useMounted();

  if (!mounted) return null;

  // ✅ localStorage sadece burada okunur
  const tasks = getTasks();
  const stats = getWeeklyStats(tasks);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h2 className="text-2xl font-semibold mb-2">Weekly Review</h2>

      <p className="text-sm text-gray-600 mb-6">
        Reflect on how you spent your time this week.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Tasks" value={stats.total} />
        <StatCard label="Completed" value={stats.completed} />
        <StatCard label="Avg. Priority" value={stats.averagePriority} />
      </div>

      <div>
        <h3 className="font-medium mb-3">Priority Distribution</h3>

        <ul className="text-sm text-gray-700 space-y-2">
          <li>
            High Impact / Low Effort: {stats.quadrant.highImpactLowEffort}
          </li>
          <li>
            High Impact / High Effort: {stats.quadrant.highImpactHighEffort}
          </li>
          <li>Low Impact / Low Effort: {stats.quadrant.lowImpactLowEffort}</li>
          <li>
            Low Impact / High Effort: {stats.quadrant.lowImpactHighEffort}
          </li>
        </ul>
      </div>
    </div>
  );
}
