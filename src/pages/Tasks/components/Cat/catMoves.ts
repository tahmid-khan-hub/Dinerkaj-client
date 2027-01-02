export type Pose = "sitting" | "walking" | "washing" | "stretching";
export type Facing = "left" | "right";

export interface CatMove {
    pose: Pose;
    place: number; // where it is on the bar: 0 is the left end, 1 is the right end
    facing: Facing;
    seconds: number; // how long this move lasts
    lastPose: Pose; // what it did before, so it does not do the same thing twice
}

const WALK_SPEED = 30; // pixels per second
const SHORTEST_WALK = 0.35; // a part of the bar

function between(min: number, max: number) {
    return min + Math.random() * (max - min);
}

export function sit(from: CatMove): CatMove {
    return { ...from, pose: "sitting", seconds: between(4, 8), lastPose: from.pose };
}

export function wash(from: CatMove): CatMove {
    return { ...from, pose: "washing", seconds: 4 };
}

export function stretch(from: CatMove): CatMove {
    return { ...from, pose: "stretching", seconds: 2.6 };
}

// room is how far the cat can walk, in pixels
export function walkTo(from: CatMove, place: number, room: number): CatMove {
    const distance = Math.abs(place - from.place) * room;

    return {
        ...from,
        pose: "walking",
        place,
        facing: place < from.place ? "left" : "right",
        seconds: distance / WALK_SPEED,
    };
}

// A random place, far enough away to be worth the walk
function randomPlace(from: number) {
    const left = from - SHORTEST_WALK;
    const right = from + SHORTEST_WALK;
    const goLeft = left >= 0 && (right > 1 || Math.random() < 0.5);

    return goLeft ? between(0, left) : between(right, 1);
}

// After every move it sits down. After sitting it picks something new, most often a walk
export function nextMove(from: CatMove, room: number): CatMove {
    if (from.pose !== "sitting") return sit(from);

    const choices: Pose[] = ["walking", "walking", "washing", "stretching"];
    const fresh = choices.filter((pose) => pose !== from.lastPose);
    const pose = fresh[Math.floor(Math.random() * fresh.length)];

    if (pose === "washing") return wash(from);
    if (pose === "stretching") return stretch(from);
    return walkTo(from, randomPlace(from.place), room);
}

// It starts at the right end of the bar
export function firstMove(): CatMove {
    return {
        pose: "sitting",
        place: 1,
        facing: "left",
        seconds: between(2, 4),
        lastPose: "sitting",
    };
}