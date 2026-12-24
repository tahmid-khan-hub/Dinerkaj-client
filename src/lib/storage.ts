import type { NotesForm } from "@/pages/Notes/lib/types";
import type { RecurringTask, RecurringTaskForm, Task, TaskForm } from "@/pages/Tasks/lib/types";

// Everything the app reads or saves goes through this file.
// Storage on the phone isn't built yet: lists are empty and every save fails.
const notReady = async (): Promise<never> => {
    throw new Error("Storage on the phone is not built yet");
};

// Tasks
export const getTasks = async (): Promise<Task[]> => [];
export const createTask: (data: TaskForm) => Promise<void> = notReady;
export const toggleTask: (id: string) => Promise<void> = notReady;
export const deleteTask: (id: string) => Promise<void> = notReady;

// Daily routines
export const getRoutines = async (): Promise<RecurringTask[]> => [];
export const createRoutine: (data: RecurringTaskForm) => Promise<void> = notReady;
export const deleteRoutine: (id: string) => Promise<void> = notReady;

// Notes
export const createNote: (data: NotesForm) => Promise<void> = notReady;
