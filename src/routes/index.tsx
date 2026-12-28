import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import hero from "@/assets/hero-doors.webp.asset.json";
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
import { doors, findDoor } from "@/lib/doors";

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

const comparison = [
  { topic: "الرطوبة", wpc: "مقاوم للماء والرطوبة", wood: "يمتص الرطوبة وينتفخ" },
  { topic: "الحشرات", wpc: "مقاوم للنمل الأبيض والسوس", wood: "معرّض للسوس" },
  { topic: "الصيانة", wpc: "ما يحتاج دهان دوري", wood: "يحتاج دهان وصيانة" },
  { topic: "الصوت", wpc: "عزل صوتي للغرف", wood: "يختلف حسب نوع الخشب" },
];

const questions = [
  {
    q: "شو هو باب WPC؟",
    a: "مادة مركبة من ألياف الخشب والبلاستيك. تعطي شكل الخشب مع مقاومة للماء والرطوبة.",
  },
  {
    q: "هل يناسب الحمام والمطبخ؟",
    a: "نعم. الباب مقاوم للرطوبة، وهذا أكثر سبب يخلي الناس تختاره للحمامات والمطابخ.",
  },
  { q: "كم مدة الكفالة؟", a: "كفالة الأبواب 10 سنوات. اسألنا عن تفاصيلها وقت طلب عرض السعر." },
  {
    q: "كيف أعرف المقاس الصحيح؟",
    a: "قِس فتحة الجدار وليس الباب القديم. الخطوات كاملة موجودة في صفحة دليل القياس.",
  },
];

function Index() {
  const [model, setModel] = useState(doors[0].id);
  const door = findDoor(model);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={hero.url}
          alt="أربعة أبواب WPC بألوان البلوط والأسود والجوزي والكريمي"
          width={2048}
          height={1152}
          fetchPriority="high"
          className="absolute inset-x-0 top-0 -z-20 h-[58%] w-full object-cover object-left lg:h-full"
        />
        <div className="hero-shade absolute inset-0 -z-10" />
        <div className="wrap flex min-h-[calc(100svh-4.5rem)] items-end pb-12 lg:max-h-[52rem] lg:items-center lg:pb-0">
          <div className="lg:w-[34%]">
            <h1 className="text-4xl leading-[1.35] font-semibold sm:text-5xl sm:leading-[1.35]">
              أبواب WPC <span className="text-primary">عصرية وفاخرة</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
              أبواب داخلية وخارجية من مصنعنا في درعا، بكفالة 10 سنوات.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 px-6 text-base">
                <a href="#door-360">لف الباب 360°</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 border-ink-muted bg-transparent px-6 text-base text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground"
              >
                <Link to="/quote">اطلب عرض سعر</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="door-360"
        className="scroll-mt-18 border-t border-ink-border bg-ink text-ink-foreground"
      >
        <div className="grid lg:grid-cols-[1.35fr_1fr]">
          <DoorViewer door={door} className="h-[38rem] lg:h-[48rem]" />
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-16">
            <h2 className="text-3xl leading-normal font-semibold">شوف الباب من كل جهة</h2>
            <p className="mt-3 max-w-md leading-relaxed text-ink-muted">
              اسحب الباب بإصبعك أو بالماوس، وافتحه وسكّره، وبدّل الموديل من هنا.
            </p>
            <div className="mt-8 max-w-xl">
              <DoorPicker selected={door} onSelect={setModel} />
            </div>
            <Button asChild className="mt-8 h-12 self-start px-6 text-base">
              <Link to="/quote" search={{ model: door.id }}>
                اطلب سعر&nbsp;<bdi>{door.name}</bdi>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl leading-normal font-semibold">من موديلاتنا</h2>
          <Link
            to="/products"
            className="py-2 font-medium text-gold-deep underline-offset-4 hover:underline"
          >
            كل الموديلات
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            doors[0],
            ...doors
              .slice(1)
              .filter((item) => ["mq-39", "gold-lines", "armoured"].includes(item.id)),
          ].map((item) => (
            <DoorCard key={item.id} door={item} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-24">
          <div>
            <h2 className="text-3xl leading-normal font-semibold">WPC أو الخشب التقليدي؟</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
              الفرق يبان مع الوقت، خصوصاً قرب الماء.
            </p>
          </div>
          <table className="w-full text-start">
            <thead>
              <tr className="border-b-2 border-foreground">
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
                <tr key={row.topic} className="border-b border-input align-top">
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

      <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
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

      <section className="bg-ink text-ink-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-16">
          <div>
            <h2 className="text-3xl leading-normal font-semibold">محتار بين موديلين؟</h2>
            <p className="mt-2 text-ink-muted">راسلنا، والاستشارة مجانية.</p>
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
