import { Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Task } from "../lib/types";
import { formatDueDate } from "../lib/utils";
import PriorityBars from "./PriorityBars";
import TaskDetails from "./TaskDetails";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const [open, setOpen] = useState(false);
  const [ticking, setTicking] = useState(false);

  const isCompleted = task.status === "completed";
  const showTick = isCompleted || ticking;

  // Show the tick for a moment before the task moves to the completed list
  const handleTick = () => {
    if (ticking) return;
    if (isCompleted) return onToggle(task.id);
    setTicking(true);
    setTimeout(() => {
      onToggle(task.id);
      // Still here after a moment? Then saving failed, so remove the tick
      setTimeout(() => setTicking(false), 500);
    }, 500);
  };

  return (
    <div className="rounded-[20px] bg-(--bg-surface)">
      <div className="flex min-h-16 items-center">
        <button
          type="button"
          onClick={handleTick}
          aria-label={`${isCompleted ? "Mark not done" : "Mark done"}: ${task.title}`}
          className="grid h-15 w-14 shrink-0 place-items-center"
        >
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full border-[2.5px] border-(--accent) transition duration-200",
              showTick && "bg-(--accent)",
            )}
          >
            {showTick && (
              <Check
                className="size-4.5 text-(--on-accent)"
                strokeWidth={3.5}
              />
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 py-3 pr-4 text-left"
        >
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                "block text-[17px] leading-snug font-semibold wrap-break-word",
                showTick && "text-(--text-muted) line-through",
              )}
            >
              {task.title}
            </span>
            <span className="block text-sm text-(--text-secondary)">
              <span className="capitalize">{task.priority}</span>
              {task.due_date && `, due ${formatDueDate(task.due_date)}`}
            </span>
          </span>
          <PriorityBars priority={task.priority} />
        </button>
      </div>

      {open && <TaskDetails task={task} onDelete={onDelete} />}
    </div>
  );
}
