import type { CompletedTasksCardProps } from "../../lib/types";
import TaskItem from "../TaskItem";
import TasksCardEmptyState from "./TasksCardEmptyState";

export default function CompletedTasksCard({ tasks, onToggle, }: CompletedTasksCardProps) {
  
  return (
    <>
      <div>
        <h2 className="mt-6 mb-3 text-lg font-bold">
          Completed Today
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        {tasks.length === 0
          ? <TasksCardEmptyState type="completed" />
          : tasks.map(task => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} />
            ))
        }
      </div>
    </>
  );
}
