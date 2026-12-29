import type { Door } from "@/lib/doors";
import { doors } from "@/lib/doors";

export function DoorPicker({
  selected,
  onSelect,
}: {
  selected: Door;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label="اختر الباب"
      className="grid grid-cols-5 items-start gap-1 sm:gap-2"
    >
      {doors.map((door) => (
        <button
          key={door.id}
          type="button"
          aria-pressed={door.id === selected.id}
          onClick={() => onSelect(door.id)}
          className="min-w-0 rounded-2xl border-2 border-transparent p-1 text-center transition-colors hover:border-ink-border aria-pressed:border-primary"
        >
          <img
            src={door.image}
            alt=""
            width={896}
            height={1120}
            loading="lazy"
            className="aspect-4/5 w-full rounded-xl object-cover"
          />
          <span className="mt-2 block pb-1 text-xs leading-snug">
            <bdi>{door.name}</bdi>
          </span>
        </button>
      ))}
    </div>
  );
}
