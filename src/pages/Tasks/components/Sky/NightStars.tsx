import { cn } from "@/lib/utils";

// Where each star sits in the sky and its size
const stars = [
    { x: 24, y: 96, size: 1 },
    { x: 326, y: 84, size: 1.1 },
    { x: 62, y: 38, size: 1.2 },
    { x: 288, y: 30, size: 0.9 },
    { x: 128, y: 86, size: 0.8 },
    { x: 226, y: 80, size: 1 },
    { x: 20, y: 24, size: 0.7 },
    { x: 334, y: 22, size: 0.8 },
    { x: 108, y: 14, size: 0.9 },
];

// More stars light up as more tasks get done
export default function NightStars({ progress }: { progress: number }) {
    const litCount = Math.round(progress * stars.length);

    return (
        <>
            {stars.map(({ x, y, size }, i) => (
                <path
                    key={`${x}-${y}`}
                    d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8 Z"
                    transform={`translate(${x} ${y}) scale(${size})`}
                    fill="#FFF1BF"
                    className={cn(
                        "transition-opacity duration-700",
                        i < litCount ? "opacity-100" : "opacity-20",
                    )}
                />
            ))}
        </>
    );
}
