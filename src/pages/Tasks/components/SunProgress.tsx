interface SunProgressProps {
  done: number;
  total: number;
}

const motion =
  "duration-900 ease-[cubic-bezier(.3,1.2,.5,1)] motion-reduce:transition-none";

export default function SunProgress({ done, total }: SunProgressProps) {
  const progress = total === 0 ? 0 : done / total; // from 0 to 1
  const left = total - done;

  let message = `${left} left today`;
  if (total === 0) message = "Add your first task";
  else if (left === 0) message = "All done today";

  return (
    <div className="relative mx-auto mt-3 max-w-87.5">
      <svg viewBox="0 0 350 200" className="block w-full" aria-hidden="true">
        <defs>
          {/* Hides everything below the horizon line */}
          <clipPath id="sky">
            <rect width="350" height="180" />
          </clipPath>
        </defs>

        <g clipPath="url(#sky)">
          {/* Dotted path the sun will follow */}
          <path
            d="M40 180 A135 135 0 0 1 310 180"
            fill="none"
            stroke="rgba(255,255,255,.16)"
            strokeWidth="4"
            strokeDasharray="1 11"
            strokeLinecap="round"
          />
          {/* Yellow path behind the sun */}
          <path
            d="M40 180 A135 135 0 0 1 310 180"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="6"
            pathLength="100"
            className={`transition-[stroke-dasharray] ${motion}`}
            style={{ strokeDasharray: `${progress * 100} 200` }}
          />
          {/* The sun */}
          <g
            className={`transition-transform ${motion}`}
            style={{
              transform: `rotate(${progress * 180}deg)`,
              transformOrigin: "175px 180px",
            }}
          >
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
          </g>
        </g>

        {/* Horizon */}
        <path d="M0 181 H350" stroke="rgba(255,255,255,.28)" strokeWidth="2" />
      </svg>

      <div className="absolute inset-x-[25%] bottom-[11%] text-center">
        <p className="text-6xl leading-[.9] font-extrabold tabular-nums">{done}</p>
        <p className="text-[17px] font-semibold">of {total} done</p>
        <p className="text-[15px] text-(--text-secondary)">{message}</p>
      </div>
    </div>
  );
}
