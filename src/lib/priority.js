export function calculatePriority(task) {
  if (task.effort === 0) return 0;
  return Number((task.impact / task.effort).toFixed(2));
}
