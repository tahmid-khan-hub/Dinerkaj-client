import type { ActiveTasksCardProps } from "../../lib/types";
import TaskGroup from "./TaskGroup";
import TasksCardEmptyState from "./TasksCardEmptyState";
import TasksCardSkeleton from "./TasksCardSkeleton";

export default function ActiveTasksCard({ groups, isLoading, onToggle, onDelete }: ActiveTasksCardProps) {
    const { overdue, today, later } = groups;

    if (isLoading) return <TasksCardSkeleton />;
    if (overdue.length + today.length + later.length === 0) return <TasksCardEmptyState type="active" />;

    return (
        <>
            <TaskGroup title="Overdue" tasks={overdue} isOverdue onToggle={onToggle} onDelete={onDelete} />
            <TaskGroup title="Today" tasks={today} onToggle={onToggle} onDelete={onDelete} />
            <TaskGroup title="Later" tasks={later} onToggle={onToggle} onDelete={onDelete} />
        </>
    );
}