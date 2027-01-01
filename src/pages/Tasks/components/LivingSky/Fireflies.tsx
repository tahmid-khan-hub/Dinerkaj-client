import type { CSSProperties } from "react";

// Where each one starts (in % of the sky), and how far it flies (in pixels)
const fireflies = [
    { left: 10, top: 80, flyX: 26, flyY: -22 },
    { left: 21, top: 68, flyX: -20, flyY: 18 },
    { left: 77, top: 78, flyX: -24, flyY: -20 },
    { left: 87, top: 63, flyX: 14, flyY: 24 },
    { left: 90, top: 85, flyX: -30, flyY: -8 },
    { left: 4, top: 62, flyX: 22, flyY: 14 },
];

export default function Fireflies() {
    return (
        <>
            {fireflies.map(({ left, top, flyX, flyY }, i) => (
                <span
                    key={left}
                    className="sky-firefly absolute"
                    style={
                        {
                            left: `${left}%`,
                            top: `${top}%`,
                            animationDuration: `${6 + i}s`,
                            animationDelay: `${i * -1.7}s`,
                            "--fly-x": `${flyX}px`,
                            "--fly-y": `${flyY}px`,
                        } as CSSProperties
                    }
                >
                    <span
                        className="sky-firefly-light block size-1.25 rounded-full bg-(--accent-light) ring-4 ring-(--accent-light)/16"
                        style={{
                            animationDuration: `${1.9 + i * 0.35}s`,
                            animationDelay: `${i * -0.8}s`,
                        }}
                    />
                </span>
            ))}
        </>
    );
}
