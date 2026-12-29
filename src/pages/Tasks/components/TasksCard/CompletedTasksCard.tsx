import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { CompletedTasksCardProps } from "../../lib/types";
import TaskItem from "../TaskItem";
import TasksCardEmptyState from "./TasksCardEmptyState";

export default function CompletedTasksCard({ tasks, onToggle, }: CompletedTasksCardProps) {
  const [open, setOpen] = useState(false);

  if (tasks.length === 0) {
    return (
      <section className="mt-6">
        <h2 className="text-lg font-bold">Completed Today</h2>
        <TasksCardEmptyState type="completed" />
      </section>
    );
  }

  return (
    <section className="mt-4">
      <h2 className="text-lg font-bold">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex min-h-12 w-full items-center justify-between"
        >
          Completed Today
          <span className="flex items-center gap-1 text-base text-(--accent)">
            {open ? "Hide" : "Show"} {tasks.length}
            <ChevronDown
              size={20}
              aria-hidden="true"
              className={cn(
                "transition-transform duration-200",
                open && "rotate-180",
              )}
            />
          </span>
        </button>
      </h2>

      {open && (
        <div className="mt-1 flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} />
          ))}
        </div>
      )}
    </section>
  );
}
