export default function DaySun() {
    return (
        <>
            <circle cx="40" cy="180" r="38" fill="var(--bg)" />
            <circle
                cx="40"
                cy="180"
                r="29"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="7"
                strokeDasharray="3.5 11.68"
            />
            <circle cx="40" cy="180" r="19" fill="var(--accent)" />
        </>
    );
}
