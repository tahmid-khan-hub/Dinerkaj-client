import { useDayPart } from "@/hooks/useDayPart";
import DayCat from "./DayCat";
import NightCat from "./NightCat";
import "./cat.css";

// The cat on top of the bottom bar: orange by day, silver in the evening, white at night
export default function BarCat({ done }: { done: number }) {
    const dayPart = useDayPart();

    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-41 px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div data-time={dayPart} className="cat mx-auto max-w-md pr-24 pb-15.5">
                {dayPart === "night" ? <NightCat done={done} /> : <DayCat done={done} />}
            </div>
        </div>
    );
}