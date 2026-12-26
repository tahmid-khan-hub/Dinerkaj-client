import type { NotesForm } from "@/pages/Notes/lib/types";

// Everything the app reads or saves goes through this file.
// Storage on the phone isn't built yet: lists are empty and every save fails.
const notReady = async (): Promise<never> => {
    throw new Error("Storage on the phone is not built yet");
};

// Notes
export const createNote: (data: NotesForm) => Promise<void> = notReady;
