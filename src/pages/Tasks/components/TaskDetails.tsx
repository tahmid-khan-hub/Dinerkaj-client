import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Task } from "../lib/types";
import DeleteDialog from "./DeleteDialog";
import EditTaskModal from "./EditTaskModal/EditTaskModal";

interface TaskDetailsProps {
    task: Task;
    onDelete?: (id: string) => void;
}

export default function TaskDetails({ task, onDelete }: TaskDetailsProps) {
    const [editOpen, setEditOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);

    return (
        <div className="pr-4 pb-4 pl-14">
            <p className="whitespace-pre-line wrap-break-word text-(--text-secondary)">
                {task.description || "No details added."}
            </p>

            {onDelete && (
                <>
                    <div className="mt-3 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setEditOpen(true)}
                            className="flex h-11 items-center gap-2 rounded-full bg-(--accent) px-5 font-bold text-(--on-accent) active:scale-95"
                        >
                            <Pencil size={18} aria-hidden="true" />
                            Edit
                        </button>
                        <button
                            type="button"
                            onClick={() => setConfirmOpen(true)}
                            className="flex h-11 items-center gap-2 rounded-full bg-(--tint)/10 px-5 font-semibold active:scale-95"
                        >
                            <Trash2 size={18} aria-hidden="true" />
                            Delete
                        </button>
                    </div>

                    {editOpen && <EditTaskModal task={task} onClose={() => setEditOpen(false)} />}

                    <DeleteDialog
                        open={confirmOpen}
                        title="Delete task?"
                        description={`"${task.title}" will be permanently removed.`}
                        isPending={false}
                        onConfirm={() => { setConfirmOpen(false); onDelete(task.id); }}
                        onCancel={() => setConfirmOpen(false)}
                    />
                </>
            )}
        </div>
    );
}