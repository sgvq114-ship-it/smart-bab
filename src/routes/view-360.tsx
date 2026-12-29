import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { DoorPicker } from "@/components/door/DoorPicker";
import { DoorViewer } from "@/components/door/DoorViewer";
import { Button } from "@/components/ui/button";
import { findDoor } from "@/lib/doors";

const title = "عرض الباب 360 درجة | سمارت باب";
const description = "لف الباب من كل الجهات، افتحه وسكّره، وبدّل بين موديلات سمارت باب قبل ما تطلب.";

export const Route = createFileRoute("/view-360")({
  validateSearch: z.object({ model: z.string().optional().catch(undefined) }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: View360,
});

function View360() {
  const { model } = Route.useSearch();
  const navigate = Route.useNavigate();
  const door = findDoor(model);

  return (
    <div className="wrap grid gap-4 py-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.5fr_1fr]">
      <DoorViewer
        door={door}
        className="h-[72svh] min-h-[34rem] overflow-hidden rounded-3xl border border-border lg:h-auto lg:max-h-[56rem]"
      />
      <div className="py-8 lg:self-center lg:ps-8">
        <h1 className="text-4xl leading-normal font-semibold">
          <bdi>{door.name}</bdi>
        </h1>
        <p className="mt-1 text-primary">
          {door.name === door.finish ? door.category : `${door.category} · ${door.finish}`}
        </p>
        <p className="mt-4 leading-relaxed text-ink-muted">{door.description}</p>
        <Button asChild className="mt-6 h-12 px-6 text-base">
          <Link to="/quote" search={{ model: door.id }}>
            اطلب سعر هذا الباب
          </Link>
        </Button>
        <h2 className="mt-10 mb-4 text-lg font-semibold">بدّل اللون أو الموديل</h2>
        <DoorPicker
          selected={door}
          onSelect={(id) =>
            void navigate({ search: { model: id }, replace: true, resetScroll: false })
          }
        />
      </div>
    </div>
  );
}
