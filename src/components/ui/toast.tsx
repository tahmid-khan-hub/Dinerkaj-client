import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

export interface ToastMessage {
    type: "success" | "error";
    text: string;
}

interface ToastProps {
    message: ToastMessage | null;
    onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [message, onClose]);

    const isError = message?.type === "error";
    const Icon = isError ? CircleAlert : CheckCircle2;

    return (
        <div
            role="status"
            className="pointer-events-none fixed inset-x-0 top-0 z-60 flex justify-center px-4 pt-[calc(1rem+env(safe-area-inset-top))]"
        >
            <AnimatePresence>
                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -40 }}
                        transition={{ duration: 0.25 }}
                        className={cn(
                            "flex min-h-13 w-full max-w-md items-center gap-3 rounded-full px-5 py-2 font-semibold",
                            isError ? "bg-(--danger) text-(--on-danger)" : "bg-(--text-primary) text-(--bg)",
                        )}
                    >
                        <Icon size={22} strokeWidth={2.4} aria-hidden="true" className="shrink-0" />
                        {message.text}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}