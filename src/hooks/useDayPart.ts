import { getDayPart, type dayPart } from "@/lib/dayPart";
import { useEffect, useState } from "react";

export function useDayPart(): dayPart {
    const [dayPart, setDayPart] = useState(getDayPart)

    useEffect(() => {
        const update = () => setDayPart(getDayPart());

        const timer = setInterval(update, 60_000); // check once a minute
        document.addEventListener("visibilitychange", update);

        return () => {
            clearInterval(timer);
            document.removeEventListener("visibilitychange", update);
        };
    }, [])

    return dayPart
}