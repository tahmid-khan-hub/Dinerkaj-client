// True when the phone is set to reduce motion
export function lessMotion() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
}