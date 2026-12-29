export default function EveningGlow() {
    return (
        <>
            <defs>
                <radialGradient id="evening-glow">
                    <stop offset="0" stopColor="#FF6B3D" stopOpacity="0.45" />
                    <stop offset="0.5" stopColor="#D9485F" stopOpacity="0.2" />
                    <stop offset="1" stopColor="#D9485F" stopOpacity="0" />
                </radialGradient>
            </defs>
            <ellipse cx="175" cy="180" rx="175" ry="150" fill="url(#evening-glow)" />
        </>
    );
}
