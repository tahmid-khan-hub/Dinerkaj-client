import { cn } from "@/lib/utils";
import type { Task } from "../../lib/types";
import TaskItem from "../TaskItem";

interface TaskGroupProps {
    title: string;
    tasks: Task[];
    isOverdue?: boolean;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function TaskGroup({ title, tasks, isOverdue, onToggle, onDelete }: TaskGroupProps) {
    if (tasks.length === 0) return null;

    return (
        <section className="mt-6">
            <h2 className={cn("mb-3 text-lg font-bold", isOverdue && "text-(--danger)")}>
                {title}
            </h2>
            <div className="flex flex-col gap-2">
                {tasks.map((task) => (
                    <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
                ))}
            </div>
        </section>
    );
}