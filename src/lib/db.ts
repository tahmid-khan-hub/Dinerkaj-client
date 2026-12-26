import Dexie, { type Table } from "dexie";
import type { Task } from "@/pages/Tasks/lib/types";

class DinerkajDatabase extends Dexie{
    tasks!: Table<Task, string>;

    constructor() {
        super("dinerkaj")
        this.version(1).stores({
            tasks: "id, created_at",
        })
    }
}

export const db = new DinerkajDatabase();