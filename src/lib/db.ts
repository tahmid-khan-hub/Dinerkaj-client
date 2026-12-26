import Dexie, { type Table } from "dexie";
import type { RecurringTask, Task } from "@/pages/Tasks/lib/types";

class DinerkajDatabase extends Dexie{
    tasks!: Table<Task, string>;
    routines!: Table<RecurringTask, string>;

    constructor() {
        super("dinerkaj")
        this.version(1).stores({
            tasks: "id, created_at",
        })
        this.version(2).stores({
            routines: "id, created_at",
        })
    }
}

export const db = new DinerkajDatabase();