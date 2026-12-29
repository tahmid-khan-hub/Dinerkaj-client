export default function NightMoon() {
    return (
        <>
            <circle cx="40" cy="180" r="34" fill="var(--bg)" />
            <circle cx="40" cy="180" r="34" fill="#FFF1BF" opacity="0.05" />
            {/* The crescent */}
            <path
                d="M40 155 A25 25 0 1 0 64 187 A21 21 0 0 1 40 155 Z"
                fill="#FFF1BF"
            />
        </>
    );
}
