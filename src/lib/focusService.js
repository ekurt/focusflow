import { getTasks } from "./taskService";

export function getDailyFocusTasks(limit = 3) {
  const tasks = getTasks();

  return tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit);
}
