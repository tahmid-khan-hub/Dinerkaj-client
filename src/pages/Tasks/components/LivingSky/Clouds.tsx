const clouds = [
    { top: 14, width: 92, opacity: 0.13, seconds: 70, delay: -14 },
    { top: 62, width: 64, opacity: 0.09, seconds: 95, delay: -70 },
];

export default function Clouds() {
    return (
        <>
            {clouds.map(({ top, width, opacity, seconds, delay }) => (
                <div
                    key={top}
                    className="sky-cross"
                    style={{ top, animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
                >
                    <svg width={width} viewBox="0 0 92 40" className="block overflow-visible" opacity={opacity}>
                        <path
                            d="M14 38 a13 13 0 0 1 2 -26 a20 20 0 0 1 37 -3 a15 15 0 0 1 22 11 a9 9 0 0 1 3 18 Z"
                            fill="white"
                        />
                    </svg>
                </div>
            ))}
        </>
    );
}
