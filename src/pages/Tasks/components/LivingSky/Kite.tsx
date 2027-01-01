export default function Kite() {
    return (
        <svg
            width="60"
            height="170"
            viewBox="0 0 60 170"
            className="sky-kite absolute top-3.5 right-8.5 overflow-visible"
        >
            {/* String */}
            <path d="M30 24 Q34 100 20 170" fill="none" stroke="rgba(255,255,255,.35)" />

            {/* Tail */}
            <path
                className="sky-kite-tail"
                d="M30 44 q7 7 0 14 t0 14"
                fill="none"
                stroke="var(--danger)"
                strokeWidth="3"
                strokeLinecap="round"
            />

            {/* Kite */}
            <path d="M30 2 L50 24 L30 46 L10 24 Z" fill="var(--accent)" />
            <path d="M30 2 L50 24 H10 Z" fill="var(--danger)" />
            <path
                d="M30 2 V46 M10 24 Q30 12 50 24"
                fill="none"
                stroke="var(--on-accent)"
                strokeWidth="1.6"
            />
        </svg>
    );
}
