import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { hop } from "./hop";
import SittingCat from "./SittingCat";
import { useCatMoves } from "./useCatMoves";
import { useMoreDone } from "./useMoreDone";
import WalkingCat from "./WalkingCat";

// The orange and silver cat. It walks, washes and stretches by itself, and hops when you finish something
export default function DayCat({ done }: { done: number }) {
    const { move, roomRef } = useCatMoves();
    const catRef = useRef<HTMLDivElement>(null);

    useMoreDone(done, useCallback(() => hop(catRef.current), []));

    const fromTheSide = move.pose === "walking" || move.pose === "stretching";

    return (
        // As wide as the walk: the bar without the cat's own 66 pixels
        <div
            ref={roomRef}
            className="w-[calc(100%-66px)]"
            style={{
                transform: `translateX(${move.place * 100}%)`,
                transition: move.pose === "walking" ? `transform ${move.seconds}s linear` : "none",
            }}
        >
            <div ref={catRef} className="w-16.5 origin-bottom">
                <div className={cn(fromTheSide && move.facing === "left" && "-scale-x-100")}>
                    {fromTheSide ? (
                        <WalkingCat stretching={move.pose === "stretching"} />
                    ) : (
                        <SittingCat washing={move.pose === "washing"} />
                    )}
                </div>
            </div>
        </div>
    );
}