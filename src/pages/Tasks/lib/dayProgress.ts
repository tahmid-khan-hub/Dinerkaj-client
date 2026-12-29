import { dateKey } from "@/lib/date";
import type { RecurringTask, Task } from "./types";

// check - is this task part of today's work?
function countsToday(task: Task, today: string): boolean {
    if (task.status === "completed") {
        return !!task.completed_at && dateKey(new Date(task.completed_at)) === today;
    }
    return !task.due_date || task.due_date <= today;
}

// counting tasks and daily routines together
export function getDayProgress(tasks: Task[], routines: RecurringTask[], today: string) {
    const todayTasks = tasks.filter((task) => countsToday(task, today));
    const doneTasks = todayTasks.filter((task) => task.status === "completed");
    const doneRoutines = routines.filter((routine) => routine.last_done === today);

    return {
        done: doneTasks.length + doneRoutines.length,
        total: todayTasks.length + routines.length,
    };
}