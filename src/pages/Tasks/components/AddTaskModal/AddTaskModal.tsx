import { Dialog } from "@/components/ui/dialog";
import type { AddTaskModalProps, TaskForm } from "../../lib/types";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTasks } from "../../lib/taskStorage";
import ModalContent from "../ModalContent";

export default function AddTaskModal({ open, onClose, onSuccess, onError } : AddTaskModalProps) {
    const queryClient = useQueryClient();
    const initialForm: TaskForm = {
        title: "",
        description: "",
        priority: "medium",
        due_date: "",
    }

    const [formData, setFormData] = useState<TaskForm>(initialForm);

    const { mutate, isPending } = useMutation({
        mutationFn: createTasks,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
            handleClose()
            onSuccess()
        },
        onError: () => { onError() }
    })

    const updateForm = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleClose = () => {
        setFormData(initialForm)
        onClose()
    }

    const handleSubmit = () => {
        if(!formData.title.trim()) return;
        mutate({
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
            due_date: formData.due_date || "",
        })
    }
    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <ModalContent
            formData={formData}
            updateForm={updateForm}
            handleClose={handleClose}
            isPending={isPending}
            onSubmit={handleSubmit}
            />
        </Dialog>
    )
}