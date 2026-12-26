import { db } from "@/lib/db";
import type { RecurringTask, RecurringTaskForm } from "./types";
import { todayKey } from "@/lib/date";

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

export async function toggleRoutine(id: string): Promise<void> {
    const routine = await db.routines.get(id)
    if (!routine) throw new Error("Routine not found");

    const today = todayKey()
    await db.routines.update(id, {
        last_done: routine.last_done === today ? undefined : today,
    })
}

export async function deleteRoutine(id: string): Promise<void> {
    await db.routines.delete(id)
}