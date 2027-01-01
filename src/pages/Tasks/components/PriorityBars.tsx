import { cn } from "@/lib/utils";
import type { Priority } from "../lib/types";

const levels: Record<Priority, number> = { low: 1, medium: 2, high: 3 };
const heights = ["h-2", "h-3.5", "h-5"];

export default function PriorityBars({ priority }: { priority: Priority }) {
    return (
        <span aria-hidden="true" className="flex items-end gap-0.75">
            {heights.map((height, i) => (
                <span
                    key={height}
                    className={cn(
                        "w-1.25 rounded-xs",
                        height,
                        i < levels[priority] ? "bg-(--accent)" : "bg-(--tint)/20",
                    )}
                />
            ))}
        </span>
    );
}