import { lessMotion } from "./lessMotion";

// Makes the cat jump once
export function hop(cat: HTMLElement | null) {
    if (!cat || lessMotion()) return;

    cat.animate(
        [
            { transform: "none" },
            { transform: "translateY(-20px) scaleY(1.05)", offset: 0.35 },
            { transform: "scaleY(0.92)", offset: 0.7 },
            { transform: "none" },
        ],
        { duration: 600, easing: "ease-out" },
    );
}