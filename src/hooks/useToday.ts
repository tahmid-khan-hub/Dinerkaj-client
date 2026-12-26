import { todayKey } from "@/lib/date";
import { useEffect, useState } from "react";

export function useToday(): string {
    const [today, setToday] = useState(todayKey)

    useEffect(() =>{
        const update = () => { setToday(todayKey()) }

        const timer = setInterval(update, 60_000); // 60 milie sec (60s)
        document.addEventListener("visibilitychange", update)

        return () => {
            clearInterval(timer)
            document.removeEventListener("visibilitychange", update)
        }
    },[])

    return today;
}