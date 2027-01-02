import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTask, getTasks, toggleTask } from "./lib/taskStorage";
import TasksPageHeading from "./components/TasksPageHeading";
import type { Task } from "./lib/types";
import { useCallback, useState } from "react";
import AddTaskModal from "./components/AddTaskModal/AddTaskModal";
import ActiveTasksCard from "./components/TasksCard/ActiveTasksCard";
import CompletedTasksCard from "./components/TasksCard/CompletedTasksCard";
import DailyRoutinesCard from "./components/DailyRoutinesCard/DailyRoutinesCard";
import Toast, { type ToastMessage } from "@/components/ui/toast";
import SunProgress from "./components/SunProgress";
import BarCat from "./components/Cat/BarCat";
import AddButton from "@/components/layout/AddButton";
import { useToday } from "@/hooks/useToday";
import { getDayProgress } from "./lib/dayProgress";
import { getRoutines } from "./lib/routineStorage";
import { groupTasks } from "./lib/taskGroups";

export default function TasksPage(){
    const [message, setMessage] = useState<ToastMessage | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const queryClient = useQueryClient();
    const { data: tasks = [], isLoading } = useQuery<Task[]>({
        queryKey: ["tasks"],
        queryFn: getTasks,
    })

    const { data: routines = [], isLoading: routinesLoading } = useQuery({
        queryKey: ["recurring-tasks"],
        queryFn: getRoutines,
    })

    const today = useToday();
    const groups = groupTasks(tasks, today);
    const progress = getDayProgress(groups, routines, today);

    const showSuccess = (text: string) => setMessage({ type: "success", text });
    const showError = (text: string) => setMessage({ type: "error", text });
    const closeMessage = useCallback(() => setMessage(null), []);

    const { mutate: toggle } = useMutation({
        mutationFn: toggleTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        },
        onError: () => showError("Couldn't update the task. Please try again."),
    })

    const { mutate: remove } = useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
        onError: () => showError("Couldn't delete the task. Please try again."),
    })

    const handleToggle = (id: string) => { toggle(id) }
    const handleDelete = (id: string) => remove(id);
    return (
        <>
            <div className="mx-auto max-w-md px-5">
                <TasksPageHeading />
                <SunProgress done={progress.done} total={progress.total} />

                <DailyRoutinesCard
                    onSuccess={() => showSuccess("Daily routine added")}
                    onError={() => showError("Couldn't add the routine. Please try again.")}
                />
                <ActiveTasksCard groups={groups} isLoading={isLoading} onToggle={handleToggle} onDelete={handleDelete} />
                <CompletedTasksCard tasks={groups.completedToday} onToggle={handleToggle} />
            </div>

            {/* Waits for the saved data, so it does not hop when the page opens */}
            {!isLoading && !routinesLoading && <BarCat done={progress.done} />}
            <AddButton label="Add a task" onClick={() => setModalOpen(true)} />

            <AddTaskModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSuccess={() => showSuccess("Task added")}
                onError={() => showError("Couldn't add the task. Please try again.")}
            />

            <Toast message={message} onClose={closeMessage} />
        </>
    )
}