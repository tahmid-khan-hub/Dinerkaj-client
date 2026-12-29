import { dateKey } from "@/lib/date";
import type { Task, TaskGroups } from "./types";

function isDoneToday(task: Task, today: string): boolean {
    return (
        task.status === "completed" &&
        !!task.completed_at &&
        dateKey(new Date(task.completed_at)) === today
    );
}

function byDueDate(a: Task, b: Task): number {
    return (a.due_date ?? "").localeCompare(b.due_date ?? "");
}

// Sorts the tasks into the lists on the Tasks page
export function groupTasks(tasks: Task[], today: string): TaskGroups {
    const pending = tasks.filter((task) => task.status === "pending");

    return {
        overdue: pending.filter((task) => task.due_date && task.due_date < today).sort(byDueDate),
        today: pending.filter((task) => !task.due_date || task.due_date === today),
        later: pending.filter((task) => task.due_date && task.due_date > today).sort(byDueDate),
        completedToday: tasks.filter((task) => isDoneToday(task, today)),
    };
}