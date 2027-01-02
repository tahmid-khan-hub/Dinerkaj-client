import { useCallback, useRef } from "react";
import { hop } from "./hop";
import SittingCat from "./SittingCat";
import { useMoreDone } from "./useMoreDone";

// The orange and silver cat. It hops when you finish something
export default function DayCat({ done }: { done: number }) {
    const catRef = useRef<HTMLDivElement>(null);

    useMoreDone(done, useCallback(() => hop(catRef.current), []));

    return (
        <div ref={catRef} className="ml-auto w-fit origin-bottom">
            <SittingCat />
        </div>
    );
}