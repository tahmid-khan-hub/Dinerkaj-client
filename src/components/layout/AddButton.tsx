import { Plus } from "lucide-react";

interface AddButtonProps {
  label: string;
  onClick: () => void;
}

export default function AddButton({ label, onClick }: AddButtonProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-45 px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-md justify-end">
        <button
          type="button"
          aria-label={label}
          onClick={onClick}
          className="pointer-events-auto grid size-16 place-items-center rounded-full bg-(--accent) text-(--on-accent) transition active:scale-90"
        >
          <Plus size={30} strokeWidth={3} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}