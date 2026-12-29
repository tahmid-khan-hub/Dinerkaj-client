import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTask, getTasks, toggleTask } from "./lib/taskStorage";
import TasksPageHeading from "./components/TasksPageHeading";
import type { Task } from "./lib/types";
import { useState } from "react";
import AddTaskModal from "./components/AddTaskModal/AddTaskModal";
import ActiveTasksCard from "./components/TasksCard/ActiveTasksCard";
import CompletedTasksCard from "./components/TasksCard/CompletedTasksCard";
import DailyRoutinesCard from "./components/DailyRoutinesCard/DailyRoutinesCard";
import { AnimatePresence } from "framer-motion";
import { SuccessAlert } from "@/hooks/Alert/SuccessAlert";
import { ErrorAlert } from "@/hooks/Alert/ErrorAlert";
import SunProgress from "./components/SunProgress";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToday } from "@/hooks/useToday";
import { getDayProgress } from "./lib/dayProgress";
import { getRoutines } from "./lib/routineStorage";

export default function TasksPage(){
    const [alertType, setAlertType] = useState<"success" | "error" | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const queryClient = useQueryClient();
    const { data: tasks = [], isLoading } = useQuery<Task[]>({
        queryKey: ["tasks"],
        queryFn: getTasks,
    })

    const { data: routines = [] } = useQuery({
        queryKey: ["recurring-tasks"],
        queryFn: getRoutines,
    })

    const today = useToday();
    const progress = getDayProgress(tasks, routines, today);

    const { mutate: toggle } = useMutation({
        mutationFn: toggleTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        },
    })

    const { mutate: remove } = useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    })

    const pendingTasks = tasks.filter(task => task.status === 'pending');
    const completedTasks = tasks.filter(task => task.status === 'completed');
    const handleToggle = (id: string) => { toggle(id) }
    const handleDelete = (id: string) => remove(id);
    return (
        <>
            <div className="mx-auto max-w-md px-5">
                <TasksPageHeading />
                <SunProgress done={progress.done} total={progress.total} />

                <Button
                    onClick={() => setModalOpen(true)}
                    className="mt-4 h-12 w-full rounded-full bg-(--accent) text-base font-bold text-(--on-accent)"
                >
                    <Plus />New Task
                </Button>

                <DailyRoutinesCard onSuccess={() => setAlertType("success")} onError={() => setAlertType("error")} />
                <ActiveTasksCard tasks={pendingTasks} isLoading={isLoading} onToggle={handleToggle} onDelete={handleDelete} />
                <CompletedTasksCard tasks={completedTasks} onToggle={handleToggle} />
            </div>

            <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)}
            onSuccess={() => setAlertType("success")} onError={() => setAlertType("error")} />

            {/* Alerts */}
            <AnimatePresence>
                {alertType === "success" && (
                    <SuccessAlert
                        title="Done!"
                        description="Your task has been added successfully."
                        onClose={() => setAlertType(null)}
                    />
                )}
                {alertType === "error" && (
                    <ErrorAlert
                        title="Something went wrong"
                        description="Failed to add task. Please try again."
                        onClose={() => setAlertType(null)}
                    />
                )}
            </AnimatePresence>
        </>
    )
}