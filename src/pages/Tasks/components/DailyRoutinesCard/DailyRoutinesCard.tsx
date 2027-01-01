import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useCallback, useState } from "react";
import Toast, { type ToastMessage } from "@/components/ui/toast";
import { useToday } from "@/hooks/useToday";
import { getRoutines, toggleRoutine } from "../../lib/routineStorage";
import type { DailyRoutinesCardProps } from "../../lib/types";
import AddRecurringTaskModal from "../AddRecurringTaskModal/AddRecurringTaskModal";
import DailyRoutinesListModal from "./DailyRoutinesListModal";
import RoutineCircle from "./RoutineCircle";

export default function DailyRoutinesCard({ onSuccess, onError }: DailyRoutinesCardProps) {
    const [addOpen, setAddOpen] = useState(false);
    const [listOpen, setListOpen] = useState(false);
    const [error, setError] = useState<ToastMessage | null>(null);
    const clearError = useCallback(() => setError(null), []);
    const today = useToday();
    const queryClient = useQueryClient();

    const { data: routines = [] } = useQuery({
        queryKey: ["recurring-tasks"],
        queryFn: getRoutines,
    });

    const { mutate: toggle } = useMutation({
        mutationFn: toggleRoutine,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["recurring-tasks"] }),
        onError: () => setError({ type: "error", text: "Couldn't update. Please try again." }),
    });

    return (
        <section>
            <div className="mt-5 mb-2 flex min-h-11 items-center justify-between">
                <h2 className="text-lg font-bold">Every day</h2>
                {routines.length > 0 && (
                    <button
                        type="button"
                        onClick={() => setListOpen(true)}
                        className="min-h-11 pl-4 font-semibold text-(--accent)"
                    >
                        Manage
                    </button>
                )}
            </div>

            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
                {routines.map((routine) => (
                    <RoutineCircle
                        key={routine.id}
                        title={routine.title}
                        done={routine.last_done === today}
                        onToggle={() => toggle(routine.id)}
                    />
                ))}

                <button
                    type="button"
                    onClick={() => setAddOpen(true)}
                    aria-label="Add a daily routine"
                    className="group flex flex-col items-center gap-1.5"
                >
                    <span className="grid size-15 place-items-center rounded-full border-2 border-dashed border-(--tint)/30 text-(--accent) transition duration-200 group-active:scale-90">
                        <Plus size={26} />
                    </span>
                    <span className="text-sm leading-tight text-(--text-secondary)">Add</span>
                </button>
            </div>

            <AddRecurringTaskModal
                open={addOpen}
                onClose={() => setAddOpen(false)}
                onSuccess={onSuccess}
                onError={onError}
            />
            <DailyRoutinesListModal
                open={listOpen}
                onClose={() => setListOpen(false)}
                routines={routines}
                onAdd={() => { setListOpen(false); setAddOpen(true); }}
            />
            <Toast message={error} onClose={clearError} />
        </section>
    );
}