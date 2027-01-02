import { useEffect, useRef } from "react";

// Runs onMore each time one more thing is done, but not when something is unticked
export function useMoreDone(done: number, onMore: () => void) {
    const lastDone = useRef(done);

    useEffect(() => {
        const moreDone = done > lastDone.current;
        lastDone.current = done;
        if (moreDone) onMore();
    }, [done, onMore]);
}