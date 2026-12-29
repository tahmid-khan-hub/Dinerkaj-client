const lines = [
    { width: 34, shift: -4 },
    { width: 26, shift: 5 },
    { width: 40, shift: -4 },
    { width: 22, shift: 5 },
    { width: 30, shift: -4 },
];

// Stays under the sun or moon as it moves along its path
export default function WaterShine({ progress }: { progress: number }) {
    const left = 50 - 38.6 * Math.cos(progress * Math.PI);

    return (
        <div className="absolute inset-x-5 top-1.25">
            <div className="relative mx-auto max-w-87.5">
                <div
                    className="absolute transition-[left] duration-900 ease-[cubic-bezier(.3,1.2,.5,1)] motion-reduce:transition-none"
                    style={{ left: `${left}%` }}
                >
                    {lines.map(({ width, shift }, i) => (
                        <span
                            key={i}
                            className="river-shine absolute h-0.75 rounded-full bg-(--shine)"
                            style={{
                                width,
                                left: shift - width / 2,
                                top: i * 8,
                                animationDelay: `${i * -0.9}s`,
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
