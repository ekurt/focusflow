export function createTask(input) {
  return {
    id: `${Date.now()}-${Math.random()}`,
    ...input,
    status: "planned",
  };
}
