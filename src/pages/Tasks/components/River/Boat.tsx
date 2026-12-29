export default function Boat({ lampOn }: { lampOn: boolean }) {
    return (
        <svg width="98" height="56" viewBox="0 0 98 56" className="overflow-visible">
            {/* Soft light around the lamp */}
            {lampOn && <circle className="river-lamp" cx="81" cy="22" r="15" fill="#FFD21F" />}

            {/* Oar */}
            <path
                className="river-oar"
                d="M20 12 L-6 52"
                stroke="var(--roof)"
                strokeWidth="2.6"
                strokeLinecap="round"
            />

            {/* Boatman */}
            <circle cx="20" cy="9" r="4" fill="var(--boatman)" />
            <path d="M15 34 L16 18 Q20 13 24 18 L25 34 Z" fill="var(--boatman)" />
            <path d="M16 20 L14 27" stroke="var(--boatman)" strokeWidth="3" strokeLinecap="round" />

            {/* Round roof */}
            <path d="M33 38 V28 Q35 15 50 15 T67 28 V38 Z" fill="var(--roof)" />
            <path
                d="M40 38 V20 M47 38 V15.5 M54 38 V15.5 M61 38 V20"
                stroke="var(--roof-line)"
                strokeWidth="1.5"
            />

            {/* Hull */}
            <path
                d="M2 22 Q12 36 30 36 H68 Q86 35 96 18 Q92 50 66 51 H32 Q8 50 2 22 Z"
                fill="var(--hull)"
            />
            <path
                d="M6 34 Q14 42 32 43 H68 Q84 42 93 32 Q88 50 66 51 H32 Q12 50 6 34 Z"
                fill="var(--hull-dark)"
            />
            <path
                d="M4 24 Q14 38 31 38.5 H68 Q85 37 95 21"
                fill="none"
                stroke="var(--shine)"
                strokeWidth="1.8"
            />

            {/* Lamp */}
            {lampOn && (
                <>
                    <path d="M81 30 V24" stroke="var(--roof-line)" strokeWidth="2" />
                    <circle cx="81" cy="22" r="3.6" fill="#FFD21F" />
                </>
            )}
        </svg>
    );
}
