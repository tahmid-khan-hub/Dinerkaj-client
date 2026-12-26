import { db } from "@/lib/db";
import type { RecurringTask, RecurringTaskForm } from "./types";

export function getRoutines(): Promise<RecurringTask[]>{
    return db.routines.orderBy("created_at").toArray();
}

export async function createRoutine(form: RecurringTaskForm): Promise<void> {
    await db.routines.add({
        id: crypto.randomUUID(),
        title: form.title,
        description: form.description,
        priority: form.priority,
        created_at: new Date().toISOString(),
    })
}

export async function deleteRoutine(id: string): Promise<void> {
    await db.routines.delete(id)
}