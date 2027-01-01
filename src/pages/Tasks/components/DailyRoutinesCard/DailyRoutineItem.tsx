import { Trash2 } from "lucide-react";
import type { RecurringTask } from "../../lib/types";
import PriorityBars from "../PriorityBars";

interface DailyRoutineItemProps {
  routine: RecurringTask;
  onDelete: (routine: RecurringTask) => void;
}

export default function DailyRoutineItem({ routine, onDelete }: DailyRoutineItemProps) {
  return (
    <li className="flex min-h-15 items-center gap-3 rounded-[20px] bg-(--tint)/10 pr-2 pl-5">
      <span className="min-w-0 flex-1 py-2 text-[17px] leading-snug font-semibold wrap-break-word">
        {routine.title}
      </span>
      <PriorityBars priority={routine.priority} />
      <button
        type="button"
        onClick={() => onDelete(routine)}
        aria-label={`Delete ${routine.title}`}
        className="grid size-11 shrink-0 place-items-center rounded-full text-(--text-secondary) active:scale-90"
      >
        <Trash2 size={20} aria-hidden="true" />
      </button>
    </li>
  );
}
