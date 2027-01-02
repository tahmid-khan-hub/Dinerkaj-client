import { cn } from "@/lib/utils";

interface WalkingCatProps {
    stretching?: boolean;
    happy?: boolean;
}

// Seen from the side, facing right. Also used when the cat stretches
export default function WalkingCat({ stretching = false, happy = false }: WalkingCatProps) {
    const eyesClosed = stretching || happy;

    return (
        <svg
            width="66"
            height="56"
            viewBox="0 0 66 56"
            aria-hidden="true"
            className={cn("overflow-visible", stretching && "cat-stretching")}
        >
            {/* Legs on the far side */}
            <path
                className="cat-leg cat-leg-back"
                d="M23 42 V53.5"
                stroke="var(--cat-far)"
                strokeWidth="5"
                strokeLinecap="round"
            />

            <g className="cat-body">
                <path
                    className="cat-leg cat-leg-front"
                    d="M47 41 V53"
                    stroke="var(--cat-far)"
                    strokeWidth="5"
                    strokeLinecap="round"
                />
                <path
                    className="cat-walk-tail"
                    d="M15 33 C5 32 3 21 8 12"
                    fill="none"
                    stroke="var(--cat-dark)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                />

                {/* Body with stripes */}
                <path
                    d="M13 32 C17 25 40 26 48 28 C54 32 51 45 45 46 H19 C11 46 9 38 13 32 Z"
                    fill="var(--cat)"
                />
                <path
                    d="M22 27.5 V33 M28 27.2 V34 M34 27.4 V33"
                    stroke="var(--cat-dark)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <path
                    className="cat-leg cat-leg-back cat-leg-front"
                    d="M42 42 V53.5"
                    stroke="var(--cat)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                />

                {/* Collar */}
                <path
                    d="M44 30 Q51 35 58 29"
                    fill="none"
                    stroke="var(--cat-collar)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                />

                {/* Head */}
                <path d="M42 16 L42 4 L50 10 L50 16 Z M55 10 L62 4 L62 17 Z" fill="var(--cat)" />
                <path d="M44 12 V8 L47.5 10.5 Z M60 12 V8 L57 10.5 Z" fill="var(--cat-pink)" />
                <ellipse cx="52" cy="20" rx="11.5" ry="10" fill="var(--cat)" />
                <path
                    d="M52 10.5 V14 M48.5 11.5 V14 M55.5 11.5 V14"
                    stroke="var(--cat-dark)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
                <ellipse cx="55.5" cy="25" rx="5.2" ry="3.6" fill="var(--cat-light)" />

                {eyesClosed ? (
                    <path
                        d="M47 20 Q49.5 16.5 52 20 M56.5 20 Q58.8 16.5 61 20"
                        fill="none"
                        stroke="var(--cat-ink)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                ) : (
                    <g fill="var(--cat-ink)">
                        <ellipse cx="49.5" cy="19" rx="1.9" ry="2.6" />
                        <ellipse cx="58.5" cy="19" rx="1.8" ry="2.6" />
                    </g>
                )}
                <path d="M54.5 23 H57.5 L56 24.7 Z" fill="var(--cat-ink)" />
            </g>

            <path
                className="cat-leg"
                d="M17.5 42 V53.5"
                stroke="var(--cat)"
                strokeWidth="5.5"
                strokeLinecap="round"
            />
        </svg>
    );
}
