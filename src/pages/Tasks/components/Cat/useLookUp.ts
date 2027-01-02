import { useCallback, useEffect, useRef, useState } from "react";

const LOOK_TIME = 1900; // milliseconds

// The sleeping cat looks up for a moment, then sleeps again
export function useLookUp() {
    const [looking, setLooking] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    const lookUp = useCallback(() => {
        window.clearTimeout(timer.current);
        setLooking(true);
        timer.current = window.setTimeout(() => setLooking(false), LOOK_TIME);
    }, []);

    // Stop the timer when the cat leaves the screen
    useEffect(() => () => window.clearTimeout(timer.current), []);

    return { looking, lookUp };
}