export default function MatrixPoint({ task }) {
  const size = 12;
  const left = `${(task.effort / 5) * 100}%`;
  const top = `${100 - (task.impact / 5) * 100}%`;

  const color =
    task.priority >= 2
      ? "bg-green-500"
      : task.priority >= 1
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div
      className={`absolute ${color} rounded-full`}
      style={{
        width: size,
        height: size,
        left,
        top,
        transform: "translate(-50%, -50%)",
      }}
      title={task.title}
    />
  );
}
