import { Link } from "@tanstack/react-router";
import { Rotate3d } from "lucide-react";

import type { Door } from "@/lib/doors";

export function DoorCard({ door }: { door: Door }) {
  return (
    <Link to="/view-360" search={{ model: door.id }} className="group block">
      <div className="aspect-4/5 overflow-hidden bg-secondary">
        <img
          src={door.image}
          alt={`باب ${door.name}، لون ${door.finish}`}
          width={896}
          height={1120}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">
            <bdi>{door.name}</bdi>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {door.category} · {door.finish}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-gold-deep group-hover:underline">
          <Rotate3d className="size-4" aria-hidden />
          لفّه 360°
        </span>
      </div>
    </Link>
  );
}
