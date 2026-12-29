import type { RecurringTask, TaskGroups } from "./types";

// How much of today is done, counting tasks and daily routines together
export function getDayProgress(groups: TaskGroups, routines: RecurringTask[], today: string) {
    const doneTasks = groups.completedToday.length;
    const leftTasks = groups.overdue.length + groups.today.length;
    const doneRoutines = routines.filter((routine) => routine.last_done === today).length;

    return {
        done: doneTasks + doneRoutines,
        total: doneTasks + leftTasks + routines.length,
    };
}