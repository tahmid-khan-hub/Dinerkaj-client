import { todayKey } from "@/lib/date";
import type { Priority } from "./types";

export const priorities: { value: Priority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export function formatDueDate(dueDate: string): string {
  if (dueDate === todayKey()) return "today";

  const [year, month, day] = dueDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}
