import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import Toast, { type ToastMessage } from "@/components/ui/toast";
import { deleteRoutine } from "../../lib/routineStorage";
import type { RecurringTask } from "../../lib/types";
import DeleteDialog from "../DeleteDialog";
import DailyRoutineItem from "./DailyRoutineItem";

interface DailyRoutinesListModalProps {
  open: boolean;
  onClose: () => void;
  routines: RecurringTask[];
  onAdd: () => void;
}

export default function DailyRoutinesListModal({ open, onClose, routines, onAdd, }: DailyRoutinesListModalProps) {
  const queryClient = useQueryClient();
  const [pendingDelete, setPendingDelete] = useState<RecurringTask | null>( null, );
  const [error, setError] = useState<ToastMessage | null>(null);
  const clearError = useCallback(() => setError(null), []);

  const { mutate, isPending } = useMutation({
    mutationFn: deleteRoutine,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recurring-tasks"] });
      setPendingDelete(null);
    },
    onError: () =>
      setError({ type: "error", text: "Couldn't delete. Please try again." }),
  });

  return (
    <>
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          aria-describedby={undefined}
          className="mx-auto max-h-[90dvh] max-w-md overflow-y-auto rounded-t-4xl bg-(--bg-elevated) px-6 pt-6 pb-[calc(1.75rem+env(safe-area-inset-bottom))] text-base text-(--text-primary) duration-300 ease-out data-[side=bottom]:border-t-0 motion-reduce:transition-none starting:translate-y-full"
        >
          <div className="flex items-center justify-between">
            <SheetTitle className="text-[26px] font-extrabold text-(--text-primary)">
              Daily routines
            </SheetTitle>
            <button
              type="button"
              onClick={onClose}
              className="h-11 pl-4 font-semibold text-(--text-secondary)"
            >
              Close
            </button>
          </div>

          {routines.length === 0 ? (
            <p className="text-(--text-secondary)">No daily routines yet.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {routines.map((routine) => (
                <DailyRoutineItem
                  key={routine.id}
                  routine={routine}
                  onDelete={setPendingDelete}
                />
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={onAdd}
            className="h-14 w-full shrink-0 rounded-full bg-(--accent) text-lg font-extrabold text-(--on-accent) transition active:scale-95"
          >
            Add a routine
          </button>
        </SheetContent>
      </Sheet>

      <DeleteDialog
        open={!!pendingDelete}
        title="Delete routine?"
        description={`"${pendingDelete?.title ?? ""}" will be permanently removed.`}
        isPending={isPending}
        onConfirm={() => pendingDelete && mutate(pendingDelete.id)}
        onCancel={() => setPendingDelete(null)}
      />
      <Toast message={error} onClose={clearError} />
    </>
  );
}
