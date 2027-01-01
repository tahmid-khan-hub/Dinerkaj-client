import { useDayPart } from "@/hooks/useDayPart";
import Boat from "./Boat";
import WaterShine from "./WaterShine";
import Wave from "./Wave";
import "./river.css";

export default function River({ progress }: { progress: number }) {
    const dayPart = useDayPart();

    return (
        <div
            aria-hidden="true"
            data-time={dayPart}
            className="river pointer-events-none relative -mx-5 -mb-2 h-21.5 overflow-hidden border-t-2 border-(--tint)/28 bg-(--water-back)"
        >
            <Wave color="var(--water-middle)" className="river-wave-back top-3.5" />
            <WaterShine progress={progress} />

            {/* One box carries the boat across, the other rocks it */}
            <div className="river-sail absolute top-2.5 left-0 w-full">
                <div className="river-boat w-24.5">
                    <Boat lampOn={dayPart === "night"} />
                </div>
            </div>

            <Wave color="var(--water-front)" className="top-12" />

            {/* Fades the water into the page */}
            <div className="absolute inset-x-0 bottom-0 h-7.5 bg-linear-to-t from-(--bg) to-transparent" />
        </div>
    );
}
