export function createTask({
  title,
  description = "",
  impact = 1,
  effort = 1,
  category = "general",
}) {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    impact,
    effort,
    category,
    status: "planned",
    createdAt: new Date().toISOString(),
  };
}
