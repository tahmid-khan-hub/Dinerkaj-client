import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import Toast, { type ToastMessage } from "@/components/ui/toast";
import { updateTask } from "../../lib/taskStorage";
import type { Task, TaskForm } from "../../lib/types";
import ModalContent from "../ModalContent";

interface EditTaskModalProps {
    task: Task;
    onClose: () => void;
}

export default function EditTaskModal({ task, onClose }: EditTaskModalProps) {
    const queryClient = useQueryClient();
    const [error, setError] = useState<ToastMessage | null>(null);
    const clearError = useCallback(() => setError(null), []);

    const [formData, setFormData] = useState<TaskForm>({
        title: task.title,
        description: task.description ?? "",
        priority: task.priority,
        due_date: task.due_date ?? "",
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (form: TaskForm) => updateTask(task.id, form),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
            onClose();
        },
        onError: () => setError({ type: "error", text: "Couldn't save. Please try again." }),
    });

    const updateForm = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        mutate({
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
        });
    };

    return (
        <>
            <Dialog open onOpenChange={onClose}>
                <ModalContent
                    formData={formData}
                    updateForm={updateForm}
                    handleClose={onClose}
                    isPending={isPending}
                    onSubmit={handleSubmit}
                    title="Edit task"
                    submitLabel="Save changes"
                />
            </Dialog>
            <Toast message={error} onClose={clearError} />
        </>
    );
}