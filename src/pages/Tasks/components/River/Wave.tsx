import { cn } from "@/lib/utils";

const wavePath = `M0 8 ${"q30 -11 60 0 t60 0 ".repeat(8)} V60 H0 Z`;

interface WaveProps {
    color: string;
    className?: string;
}

export default function Wave({ color, className }: WaveProps) {
    return (
        <div className={cn("river-wave absolute left-0", className)}>
            <svg width="960" height="60" viewBox="0 0 960 60" className="block max-w-none">
                <path d={wavePath} fill={color} />
            </svg>
        </div>
    );
}
