import { useDayPart } from "@/hooks/useDayPart";
import LivingSky from "./LivingSky/LivingSky";
import River from "./River/River";
import DaySun from "./Sky/DaySun";
import EveningGlow from "./Sky/EveningGlow";
import EveningSun from "./Sky/EveningSun";
import NightMoon from "./Sky/NightMoon";
import NightStars from "./Sky/NightStars";

interface SunProgressProps {
  done: number;
  total: number;
}

const motion =
  "duration-900 ease-[cubic-bezier(.3,1.2,.5,1)] motion-reduce:transition-none";

const looks = {
  day: { Body: DaySun, line: "var(--accent)" },
  evening: { Body: EveningSun, line: "#FF8A4A" },
  night: { Body: NightMoon, line: "#FFF1BF" },
};

export default function SunProgress({ done, total }: SunProgressProps) {
  const dayPart = useDayPart();
  const { Body, line } = looks[dayPart];

  const progress = total === 0 ? 0 : done / total; // from 0 to 1
  const left = total - done;

  let message = `${left} left today`;
  if (total === 0) message = "Nothing due today";
  else if (left === 0) message = "All done today";

  return (
    <>
      <div className="relative mx-auto mt-3 max-w-87.5">
        <LivingSky />
        <svg viewBox="0 0 350 180" className="relative block w-full" aria-hidden="true">
          <defs>
            {/* Hides everything below the horizon line */}
            <clipPath id="sky">
              <rect width="350" height="180" />
            </clipPath>
          </defs>

          <g clipPath="url(#sky)">
            {dayPart === "evening" && <EveningGlow />}
            {dayPart === "night" && <NightStars progress={progress} />}

            {/* Dotted path the sun or moon will follow */}
            <path
              d="M40 180 A135 135 0 0 1 310 180"
              fill="none"
              stroke="var(--tint)"
              strokeOpacity="0.2"
              strokeWidth="4"
              strokeDasharray="1 11"
              strokeLinecap="round"
            />
            {/* Coloured line behind it */}
            <path
              d="M40 180 A135 135 0 0 1 310 180"
              fill="none"
              stroke={line}
              strokeWidth="6"
              pathLength="100"
              className={`transition-[stroke-dasharray] ${motion}`}
              style={{ strokeDasharray: `${progress * 100} 200` }}
            />
            {/* The outer group moves it, the inner group keeps it upright */}
            <g
              className={`transition-transform ${motion}`}
              style={{
                transform: `rotate(${progress * 180}deg)`,
                transformOrigin: "175px 180px",
              }}
            >
              <g
                className={`transition-transform ${motion}`}
                style={{
                  transform: `rotate(${progress * -180}deg)`,
                  transformOrigin: "40px 180px",
                }}
              >
                <Body />
              </g>
            </g>
          </g>
        </svg>

        <div className="absolute inset-x-[25%] bottom-0.5 text-center">
          <p className="text-6xl leading-[.9] font-extrabold tabular-nums">{done}</p>
          <p className="text-[17px] font-semibold">of {total} done</p>
          <p className="text-[15px] text-(--text-secondary)">{message}</p>
        </div>
      </div>

      <River progress={progress} />
    </>
  );
}
