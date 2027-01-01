import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, } from "@/components/ui/alert-dialog";
import type { DeleteDialogProps } from "../lib/types";

export default function DeleteDialog({ open, title, description, isPending, onConfirm, onCancel, }: DeleteDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent
        onEscapeKeyDown={onCancel}
        className="gap-0 rounded-[28px] bg-(--bg-elevated) p-6 text-(--text-primary) ring-0"
      >
        <AlertDialogTitle className="text-[22px] leading-tight font-extrabold">
          {title}
        </AlertDialogTitle>
        <AlertDialogDescription className="mt-2 text-base wrap-anywhere text-(--text-secondary)">
          {description}
        </AlertDialogDescription>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <AlertDialogCancel
            onClick={onCancel}
            disabled={isPending}
            className="h-12! rounded-full border-0! bg-(--tint)/10 text-base! font-semibold! text-(--text-primary)"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending}
            className="h-12! rounded-full border-0! bg-(--danger) text-base! font-bold! text-(--on-danger)"
          >
            Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
