export default function EveningSun() {
    return (
        <>
            <defs>
                <linearGradient id="evening-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FFD21F" />
                    <stop offset="1" stopColor="#FF6B3D" />
                </linearGradient>
            </defs>

            {/* Soft light around the sun */}
            <circle cx="40" cy="180" r="39" fill="#FF8A4A" opacity="0.16" />
            <circle cx="40" cy="180" r="32" fill="#FF8A4A" opacity="0.28" />
            <circle cx="40" cy="180" r="25" fill="url(#evening-sun)" />
        </>
    );
}
