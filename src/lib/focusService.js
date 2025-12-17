export function getDailyFocusTasks(tasks, limit = 3) {
  return tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit);
}
