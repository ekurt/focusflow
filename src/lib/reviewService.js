import { getTasks } from "./taskService";

export function getWeeklyStats() {
  const tasks = getTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;

  const averagePriority =
    total === 0
      ? 0
      : Number(
          (tasks.reduce((sum, t) => sum + t.priority, 0) / total).toFixed(2)
        );

  const quadrant = {
    highImpactLowEffort: 0,
    highImpactHighEffort: 0,
    lowImpactLowEffort: 0,
    lowImpactHighEffort: 0,
  };

  tasks.forEach((task) => {
    const highImpact = task.impact >= 3;
    const highEffort = task.effort >= 3;

    if (highImpact && !highEffort) quadrant.highImpactLowEffort++;
    if (highImpact && highEffort) quadrant.highImpactHighEffort++;
    if (!highImpact && !highEffort) quadrant.lowImpactLowEffort++;
    if (!highImpact && highEffort) quadrant.lowImpactHighEffort++;
  });

  return {
    total,
    completed,
    averagePriority,
    quadrant,
  };
}
