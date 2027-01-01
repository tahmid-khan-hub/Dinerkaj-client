const flocks = [
    {
        top: 18,
        opacity: 1,
        seconds: 24,
        delay: -9,
        birds: [
            { x: 52, y: 14 },
            { x: 34, y: 5 },
            { x: 34, y: 24 },
            { x: 14, y: 0 },
            { x: 14, y: 31 },
        ],
    },
    {
        top: 70,
        opacity: 0.65,
        seconds: 33,
        delay: -27,
        birds: [
            { x: 0, y: 6 },
            { x: 20, y: 0 },
            { x: 38, y: 9 },
        ],
    },
];

export default function Birds() {
    return (
        <>
            {flocks.map(({ top, opacity, seconds, delay, birds }) => (
                <div
                    key={top}
                    className="sky-cross"
                    style={{
                        top,
                        opacity,
                        animationDuration: `${seconds}s`,
                        animationDelay: `${delay}s`,
                    }}
                >
                    {birds.map(({ x, y }, i) => (
                        <svg
                            key={`${x}-${y}`}
                            width="24"
                            height="14"
                            viewBox="0 0 20 12"
                            className="sky-bird absolute"
                            style={{ left: x, top: y, animationDelay: `${i * -0.13}s` }}
                        >
                            <path
                                d="M1 3 Q6 1 10 8 Q14 1 19 3"
                                fill="none"
                                stroke="#FFD9B8"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ))}
                </div>
            ))}
        </>
    );
}
