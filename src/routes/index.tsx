import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { DoorPicker } from "@/components/door/DoorPicker";
import { DoorViewer } from "@/components/door/DoorViewer";
import { DoorCard } from "@/components/site/DoorCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/business";
import { colorDoors, doors, findDoor } from "@/lib/doors";
import { comparison, questions } from "@/lib/knowledge";

const title = "سمارت باب | أبواب WPC داخلية وأبواب مصفحة في درعا";
const description =
  "أبواب داخلية وخارجية من مصنع سمارت باب في درعا. لف الباب 360 درجة، اختر الموديل، واطلب عرض سعر.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const heroDoors = ["mocha", "royal", "beige", "walnut", "smoke"].map(findDoor);

function HeroDoors() {
  const [active, setActive] = useState("royal");
  return (
    <div className="flex h-[24rem] gap-2 sm:h-[32rem] sm:gap-3 lg:h-[38rem]">
      {heroDoors.map((door, index) => {
        const current = door.id === active;
        return (
          <div
            key={door.id}
            style={{ animationDelay: `${index * 90}ms` }}
            className={`panel-in relative min-w-0 basis-0 overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none ${current ? "grow-[4.5]" : "grow"}`}
          >
            <button
              type="button"
              aria-label={`باب لون ${door.name}`}
              aria-pressed={current}
              onClick={() => setActive(door.id)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(door.id);
              }}
              className="size-full cursor-pointer"
            >
              <img
                src={door.image}
                alt=""
                width={1152}
                height={1440}
                fetchPriority={index === 1 ? "high" : "auto"}
                className={`size-full object-cover transition-opacity duration-500 ${current ? "" : "opacity-70"}`}
              />
            </button>
            {current && (
              <Link
                to="/view-360"
                search={{ model: door.id }}
                className="absolute inset-x-3 bottom-3 flex min-h-12 items-center justify-between gap-2 rounded-2xl bg-background/85 px-4 text-sm hover:text-primary"
              >
                <span className="font-display font-semibold">{door.name}</span>
                <span className="text-primary">لفّه 360°</span>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Index() {
  const [model, setModel] = useState(doors[0].id);
  const door = findDoor(model);

  return (
    <>
      <section className="wrap grid items-center gap-10 pt-10 pb-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.45fr] lg:gap-14 lg:py-12">
        <div>
          <h1 className="text-4xl leading-[1.35] font-semibold sm:text-5xl sm:leading-[1.35] xl:text-6xl xl:leading-[1.35]">
            أبواب WPC <span className="text-primary">عصرية وفاخرة</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            أبواب داخلية وخارجية من مصنعنا في درعا، بكفالة 10 سنوات.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-13 rounded-2xl px-7 text-base">
              <Link to="/quote">اطلب عرض سعر</Link>
            </Button>
            <Button asChild variant="outline" className="h-13 rounded-2xl px-7 text-base">
              <a href="#door-360">لف الباب 360°</a>
            </Button>
          </div>
        </div>
        <HeroDoors />
      </section>

      <section className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl leading-normal font-semibold sm:text-4xl sm:leading-normal">
            اختر لون بابك
          </h2>
          <Link
            to="/products"
            className="py-2 font-medium text-gold-deep underline-offset-4 hover:underline"
          >
            كل الألوان والموديلات
          </Link>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {colorDoors.map((item) => (
            <div key={item.id} className="reveal">
              <DoorCard door={item} />
            </div>
          ))}
        </div>
      </section>

      <section id="door-360" className="wrap scroll-mt-24 py-16 lg:py-24">
        <div className="surface grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
          <DoorViewer door={door} className="h-[36rem] lg:h-auto lg:min-h-[48rem]" />
          <div className="flex flex-col justify-center px-5 py-10 md:px-10">
            <h2 className="text-3xl leading-normal font-semibold">شوف الباب من كل جهة</h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
              اسحب الباب بإصبعك أو بالماوس، وافتحه وسكّره، وبدّل اللون من هنا.
            </p>
            <div className="mt-7">
              <DoorPicker selected={door} onSelect={setModel} />
            </div>
            <Button asChild className="mt-7 h-12 self-start px-6 text-base">
              <Link to="/quote" search={{ model: door.id }}>
                اطلب سعر&nbsp;<bdi>{door.name}</bdi>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="wrap reveal py-16">
        <div className="surface grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:p-14">
          <div>
            <h2 className="text-3xl leading-normal font-semibold">WPC أو الخشب التقليدي؟</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
              الفرق يبان مع الوقت، خصوصاً قرب الماء.
            </p>
          </div>
          <table className="w-full text-start">
            <thead>
              <tr className="border-b border-primary">
                <td />
                <th scope="col" className="px-3 pb-4 text-start font-display font-semibold">
                  WPC
                </th>
                <th
                  scope="col"
                  className="px-3 pb-4 text-start font-display font-medium text-muted-foreground"
                >
                  خشب تقليدي
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.topic} className="border-b border-border align-top last:border-b-0">
                  <th scope="row" className="py-5 text-start font-medium text-gold-deep">
                    {row.topic}
                  </th>
                  <td className="px-3 py-5 font-medium">{row.wpc}</td>
                  <td className="px-3 py-5 text-muted-foreground">{row.wood}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
        <h2 className="text-3xl leading-normal font-semibold">أسئلة تتكرر علينا</h2>
        <Accordion type="single" collapsible>
          {questions.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="py-5 text-start text-lg font-medium">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-xl text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="wrap reveal pt-8">
        <div className="surface flex flex-wrap items-center justify-between gap-8 p-8 sm:p-12">
          <div>
            <h2 className="text-3xl leading-normal font-semibold">محتار بين لونين؟</h2>
            <p className="mt-2 text-muted-foreground">راسلنا، والاستشارة مجانية.</p>
          </div>
          <Button asChild className="h-12 px-6 text-base">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              راسلنا على واتساب
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
