import { createTask } from "./taskModel";
import { calculatePriority } from "./priority";
import { getStoredTasks, saveTasks } from "./taskStorage";

export function addTask(input) {
  const tasks = getStoredTasks();
  const task = createTask(input);

  const enrichedTask = {
    ...task,
    priority: calculatePriority(task),
  };

  const updatedTasks = [...tasks, enrichedTask];
  saveTasks(updatedTasks);

  return enrichedTask;
}

export function getTasks() {
  return getStoredTasks();
}

export function updateTask(id, updates) {
  const tasks = getStoredTasks();

  const updatedTasks = tasks.map((task) => {
    if (task.id !== id) return task;

    const updated = { ...task, ...updates };
    return {
      ...updated,
      priority: calculatePriority(updated),
    };
  });

  saveTasks(updatedTasks);
  return updatedTasks;
}

export function deleteTask(id) {
  const tasks = getStoredTasks();
  const updatedTasks = tasks.filter((task) => task.id !== id);
  saveTasks(updatedTasks);
  return updatedTasks;
}
