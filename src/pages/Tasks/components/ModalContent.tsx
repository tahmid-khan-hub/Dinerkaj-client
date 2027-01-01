import { SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { ModalContentProps } from "../lib/types";
import { priorities } from "../lib/utils";

export default function ModalContent({ formData, updateForm, handleClose, isPending, onSubmit, title, submitLabel,showDueDate = true, }: ModalContentProps) {
  const canSave = formData.title.trim() !== "" && !isPending;

  return (
    <SheetContent
      side="bottom"
      showCloseButton={false}
      aria-describedby={undefined}
      className="mx-auto max-h-[90dvh] max-w-md overflow-y-auto rounded-t-4xl bg-(--bg-elevated) px-6 pt-6 pb-[calc(1.75rem+env(safe-area-inset-bottom))] text-base text-(--text-primary) duration-300 ease-out data-[side=bottom]:border-t-0 motion-reduce:transition-none starting:translate-y-full"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault(); if (canSave) onSubmit();
        }}
      >
        <div className="flex items-center justify-between">
          <SheetTitle className="text-[26px] font-extrabold text-(--text-primary)">
            {title ?? "New task"}
          </SheetTitle>
          <button
            type="button"
            onClick={handleClose}
            className="h-11 pl-4 font-semibold text-(--text-secondary)">Cancel</button>
        </div>

        <input
          type="text"
          autoFocus
          aria-label="Title"
          placeholder="What needs doing?"
          value={formData.title}
          onChange={(e) => updateForm("title", e.target.value)}
          className="mt-2 h-14 w-full border-b-2 border-(--accent) bg-transparent text-[22px] font-semibold outline-none placeholder:text-(--text-muted)"
        />
        <textarea
          rows={2}
          aria-label="Details"
          placeholder="Details, if you need them"
          value={formData.description}
          onChange={(e) => updateForm("description", e.target.value)}
          className="mt-3 w-full resize-none bg-transparent outline-none placeholder:text-(--text-muted)"
        />

        <p className="mt-2 mb-2 font-semibold">Priority</p>
        <div className="grid grid-cols-3 gap-2">
          {priorities.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={formData.priority === value}
              onClick={() => updateForm("priority", value)}
              className={cn(
                "h-12 rounded-full bg-(--tint)/10 font-bold transition active:scale-95",
                formData.priority === value &&
                  "bg-(--accent) text-(--on-accent)",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {showDueDate && (
          <label className="mt-3 flex min-h-12 items-center justify-between font-semibold">
            Due date
            <input
              type="date"
              value={formData.due_date ?? ""}
              onChange={(e) => updateForm("due_date", e.target.value)}
              className="h-12 bg-transparent text-right outline-none"
            />
          </label>
        )}

        <button
          type="submit"
          disabled={!canSave}
          className="mt-4 h-14 w-full rounded-full bg-(--accent) text-lg font-extrabold text-(--on-accent) transition active:scale-95 disabled:opacity-40"
        >
          {isPending ? "Saving..." : (submitLabel ?? "Add task")}
        </button>
      </form>
    </SheetContent>
  );
}
