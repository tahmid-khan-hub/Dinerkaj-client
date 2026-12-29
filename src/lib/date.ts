// Turns a date into text, "2026-12-29"
export function dateKey(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

export function todayKey(): string {
    return dateKey(new Date());
}