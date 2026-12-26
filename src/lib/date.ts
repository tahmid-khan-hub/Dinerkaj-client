export function todayKey(): string {
    const now = new Date()
    const month = String(now.getMonth()+1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}` // 2026-12-26
}