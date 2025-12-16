"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/lib/taskService";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8">
      <TaskForm onAdd={(task) => setTasks((prev) => [...prev, task])} />
      <h2 className="text-2xl font-semibold mb-6">Tasks</h2>

      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks yet. Add one to get started.</p>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
