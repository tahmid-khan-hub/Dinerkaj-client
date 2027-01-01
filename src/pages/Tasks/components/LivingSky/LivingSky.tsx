import { useDayPart } from "@/hooks/useDayPart";
import Birds from "./Birds";
import Clouds from "./Clouds";
import Fireflies from "./Fireflies";
import Kite from "./Kite";
import ShootingStar from "./ShootingStar";
import "./living-sky.css";

// The small moving things behind the sun or moon
export default function LivingSky() {
    const dayPart = useDayPart();

    return (
        <div
            aria-hidden="true"
            className="living-sky pointer-events-none absolute -inset-x-5 inset-y-0 overflow-hidden"
        >
            {dayPart === "day" && (
                <>
                    <Clouds />
                    <Kite />
                </>
            )}
            {dayPart === "evening" && <Birds />}
            {dayPart === "night" && (
                <>
                    <Fireflies />
                    <ShootingStar />
                </>
            )}
        </div>
    );
}
