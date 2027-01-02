import { useLayoutEffect } from "react";
import { useDayPart } from "./useDayPart";

export function useDayTheme() {
    const dayPart = useDayPart();

    useLayoutEffect(() => {
        document.documentElement.dataset.time = dayPart;
    }, [dayPart]);
}