export type dayPart = "day" | "evening" | "night";

// 24 hr format
const DAY_STARTS = 5; // 5:00 AM
const EVENING_STARTS = 17; // 5:00 PM
const NIGHT_STARTS = 19; // 7:00 PM

export function getDayPart(): dayPart {
    const hour = new Date().getHours();

    if (hour >= NIGHT_STARTS || hour < DAY_STARTS) return "night";
    if (hour >= EVENING_STARTS) return "evening";
    return "day";
}