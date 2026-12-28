import { createFileRoute } from "@tanstack/react-router";

import { DoorCard } from "@/components/site/DoorCard";
import { doors } from "@/lib/doors";

const title = "موديلات الأبواب | سمارت باب";
const description =
  "أبواب WPC داخلية وأبواب مدخل مصفحة من سمارت باب، وكل موديل تقدر تلفه 360 درجة.";

export const Route = createFileRoute("/products")({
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
  component: Products,
});

function Products() {
  return (
    <div className="wrap py-14 lg:py-20">
      <h1 className="text-4xl leading-normal font-semibold">الموديلات</h1>
      <p className="mt-2 max-w-lg text-lg text-muted-foreground">
        اضغط على أي باب عشان تلفه وتفتحه.
      </p>
      {(["داخلي WPC", "خارجي مصفح"] as const).map((category) => (
        <section key={category} className="mt-14">
          <h2 className="border-b border-input pb-4 text-2xl font-semibold">
            {category === "داخلي WPC" ? "أبواب داخلية WPC" : "أبواب خارجية مصفحة"}
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {doors
              .filter((door) => door.category === category)
              .map((door) => (
                <DoorCard key={door.id} door={door} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
