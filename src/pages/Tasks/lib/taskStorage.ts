import { db } from "@/lib/db";
import type { Task, TaskForm } from "./types";

export function getTasks(): Promise<Task[]> {
    return db.tasks.orderBy("created_at").toArray();
}

export async function createTasks(form: TaskForm): Promise<void> {
    await db.tasks.add({
        id: crypto.randomUUID(),
        title: form.title,
        description: form.description,
        priority: form.priority,
        due_date: form.due_date || null,
        status: "pending",
        completed_at: null,
        created_at: new Date().toISOString(),
    })
}

export async function updateTask(id: string, form: TaskForm): Promise<void> {
    const updated = await db.tasks.update(id, {
        title: form.title,
        description: form.description,
        priority: form.priority,
        due_date: form.due_date || null,
    })
    if (!updated) throw new Error("Task not found");
}

export async function toggleTask(id: string): Promise<void> {
    const task = await db.tasks.get(id)
    if (!task) throw new Error("Task not found");

    const isCompleted = task.status === "completed";
    await db.tasks.update(id, {
        status: isCompleted ? "pending" : "completed",
        completed_at: isCompleted ? null : new Date().toISOString(),
    });
}

export async function deleteTask(id: string): Promise<void> {
  await db.tasks.delete(id);
}