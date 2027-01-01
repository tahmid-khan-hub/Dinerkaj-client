import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface RoutineCircleProps {
    title: string;
    done: boolean;
    onToggle: () => void;
}

export default function RoutineCircle({ title, done, onToggle }: RoutineCircleProps) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-pressed={done}
            className="group flex min-w-0 flex-col items-center gap-1.5"
        >
            <span
                className={cn(
                    "grid size-15 place-items-center rounded-full border-2 text-2xl font-extrabold transition duration-200 group-active:scale-90",
                    done
                        ? "border-(--accent) bg-(--accent) text-(--on-accent)"
                        : "border-(--tint)/30 bg-(--tint)/5",
                )}
            >
                {done ? <Check size={28} strokeWidth={3} /> : title.charAt(0).toUpperCase()}
            </span>
            <span
                className={cn(
                    "line-clamp-2 w-full text-center text-sm leading-tight wrap-break-word",
                    !done && "text-(--text-secondary)",
                )}
            >
                {title}
            </span>
        </button>
    );
}