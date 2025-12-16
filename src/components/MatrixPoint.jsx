import { useState } from "react";
import MatrixTooltip from "./MatrixTooltip";
import { useRouter } from "next/navigation";

export default function MatrixPoint({ task }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  const effort = Number(task.effort);
  const impact = Number(task.impact);

  const left = `${(effort / 5) * 100}%`;
  const top = `${100 - (impact / 5) * 100}%`;

  const color =
    task.priority >= 2
      ? "bg-green-500"
      : task.priority >= 1
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div
      className="absolute"
      style={{
        left,
        top,
        transform: "translate(-50%, -50%)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`w-3 h-3 rounded-full ${color} cursor-pointer`}
        onClick={() => router.push("/focus")}
      />

      {hovered && <MatrixTooltip task={task} />}
    </div>
  );
}
