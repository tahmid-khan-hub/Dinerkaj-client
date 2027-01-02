import { useEffect, useRef, useState } from "react";
import { firstMove, nextMove } from "./catMoves";
import { lessMotion } from "./lessMotion";

// Gives the cat something new to do each time a move ends
export function useCatMoves() {
    const [move, setMove] = useState(firstMove);
    const roomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (lessMotion()) return;

        const timer = window.setTimeout(() => {
            const room = roomRef.current?.clientWidth ?? 0;
            setMove(nextMove(move, room));
        }, move.seconds * 1000);

        return () => window.clearTimeout(timer);
    }, [move]);

    return { move, roomRef };
}