import { cn } from "@/lib/utils";

// Curled up for the night. When looking is true, it lifts its head and opens its eyes
export default function SleepingCat({ looking = false }: { looking?: boolean }) {
    return (
        <svg
            width="66"
            height="56"
            viewBox="0 0 66 56"
            aria-hidden="true"
            className={cn("overflow-visible", looking && "cat-looking")}
        >
            {!looking && (
                <g fill="#FFF1BF" fontWeight="800">
                    <text className="cat-z" x="12" y="27" fontSize="13">z</text>
                    <text className="cat-z cat-z-late" x="19" y="20" fontSize="17">z</text>
                </g>
            )}

            {/* Body and tail */}
            <path
                className="cat-breath"
                d="M8 56 C8 41 20 33 36 33 S63 43 62 56 Z"
                fill="var(--cat)"
            />
            <path
                className="cat-sleep-tail"
                d="M59 51 C54 54.5 42 53 32 52"
                fill="none"
                stroke="var(--cat-dark)"
                strokeWidth="6.5"
                strokeLinecap="round"
            />

            <g className="cat-sleep-head">
                {/* Ears: the second one twitches */}
                <path d="M5 42 L6 30 L14 35 L16 43 Z" fill="var(--cat)" />
                <path d="M8.5 37 V33 L12 35.5 Z" fill="var(--cat-pink)" />
                <g className="cat-sleep-ear">
                    <path d="M19 35 L28 30 L28 43 L18 43 Z" fill="var(--cat)" />
                    <path d="M25.5 37 V33 L22 35.5 Z" fill="var(--cat-pink)" />
                </g>

                <ellipse
                    cx="16.5"
                    cy="45.5"
                    rx="13"
                    ry="10.5"
                    fill="var(--cat)"
                    stroke="var(--cat-dark)"
                    strokeWidth="0.8"
                />
                <ellipse cx="16.5" cy="51" rx="5.5" ry="3.6" fill="var(--cat-light)" />

                {looking ? (
                    <g fill="var(--cat-ink)">
                        <ellipse cx="11.5" cy="44.5" rx="2" ry="2.7" />
                        <ellipse cx="22" cy="44.5" rx="2" ry="2.7" />
                    </g>
                ) : (
                    <path
                        d="M8 45 Q11 48 14 45 M19 45 Q22 48 25 45"
                        fill="none"
                        stroke="var(--cat-ink)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                )}
                <path d="M15 48.5 H18 L16.5 50.2 Z" fill="var(--cat-ink)" />
            </g>
        </svg>
    );
}
