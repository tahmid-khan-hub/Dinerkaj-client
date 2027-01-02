import { cn } from "@/lib/utils";

interface SittingCatProps {
    washing?: boolean;
    happy?: boolean;
}

// Sits facing you. Its colours and movement come from cat.css
export default function SittingCat({ washing = false, happy = false }: SittingCatProps) {
    const eyesClosed = washing || happy;

    return (
        <svg
            width="66"
            height="56"
            viewBox="0 0 66 56"
            aria-hidden="true"
            className={cn("overflow-visible", washing && "cat-washing", happy && "cat-happy")}
        >
            <path
                className="cat-tail"
                d="M43 50 C58 51 61 40 54 29"
                fill="none"
                stroke="var(--cat-dark)"
                strokeWidth="6.5"
                strokeLinecap="round"
            />

            {/* Body, chest and front legs */}
            <path d="M13 56 C11 41 17 27 28 27 S47 41 46 56 Z" fill="var(--cat)" />
            <path d="M28 31 C21 34 21 47 28 49 C35 47 35 34 28 31 Z" fill="var(--cat-light)" />
            <path
                d="M23 56 V49 M33 56 V49"
                stroke="var(--cat-dark)"
                strokeWidth="1.8"
                strokeLinecap="round"
            />

            {/* Collar */}
            <path
                d="M18.5 29 Q28 35 37.5 29"
                fill="none"
                stroke="var(--cat-collar)"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
            <circle cx="28" cy="33.5" r="2.5" fill="var(--cat-collar)" />

            <g className="cat-head">
                {/* Ears: the second one twitches */}
                <path d="M16 16 L15 2 L25 8 L26 16 Z" fill="var(--cat)" />
                <path d="M18 11 V6.5 L22 9 Z" fill="var(--cat-pink)" />
                <g className="cat-ear">
                    <path d="M30 16 L31 8 L41 2 L40 16 Z" fill="var(--cat)" />
                    <path d="M38 11 V6.5 L34 9 Z" fill="var(--cat-pink)" />
                </g>

                <ellipse cx="28" cy="18.5" rx="13.5" ry="11.5" fill="var(--cat)" />
                <path
                    d="M28 7.5 V12 M24 8.5 V11.5 M32 8.5 V11.5"
                    stroke="var(--cat-dark)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <ellipse cx="28" cy="24.5" rx="6" ry="4.2" fill="var(--cat-light)" />

                {eyesClosed ? (
                    <path
                        d="M19.5 18.5 Q22.5 14.5 25.5 18.5 M30.5 18.5 Q33.5 14.5 36.5 18.5"
                        fill="none"
                        stroke="var(--cat-ink)"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                ) : (
                    <g className="cat-eyes" fill="var(--cat-ink)">
                        <ellipse cx="22.5" cy="17.5" rx="2.1" ry="2.9" />
                        <ellipse cx="33.5" cy="17.5" rx="2.1" ry="2.9" />
                    </g>
                )}

                {/* Nose and mouth */}
                <path d="M26.5 22 H29.5 L28 23.7 Z" fill="var(--cat-ink)" />
                <path
                    d="M28 23.7 Q26 26.5 24 24.8 M28 23.7 Q30 26.5 32 24.8"
                    fill="none"
                    stroke="var(--cat-ink)"
                    strokeLinecap="round"
                />
            </g>

            {/* The paw it licks */}
            {washing && (
                <g className="cat-paw" fill="none" strokeLinecap="round">
                    <path d="M39 46 Q43 36 34.5 29" stroke="var(--cat-dark)" strokeWidth="8" />
                    <path d="M39 46 Q43 36 34.5 29" stroke="var(--cat)" strokeWidth="6" />
                    <circle cx="34.5" cy="29" r="3" fill="var(--cat-light)" />
                </g>
            )}
        </svg>
    );
}
