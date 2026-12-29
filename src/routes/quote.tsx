import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import { WhatsappIcon } from "@/components/site/WhatsappIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { business, whatsappLink } from "@/lib/business";
import { doorColors, doors, modelDoors } from "@/lib/doors";
import { quoteMessage } from "@/lib/quote-message";
import { quoteSchema } from "@/lib/quote-schema";
import { submitQuote } from "@/lib/quote.functions";
import { governorates, syria } from "@/lib/syria";

const title = "اطلب عرض سعر | سمارت باب";
const description = "اختر اللون ومنطقتك وعدد الأبواب، وتوصلنا تفاصيلك على واتساب.";
const UNDECIDED = "لم أقرر بعد";
const OTHER_AREA = "منطقة أخرى";

export const Route = createFileRoute("/quote")({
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
  component: Quote,
});

/** Opens the WhatsApp chat; the editor preview runs in a frame WhatsApp refuses to load in. */
function openWhatsapp(link: string) {
  if (window.self === window.top) window.location.assign(link);
  else window.open(link, "_blank", "noopener");
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Quote() {
  const { model } = Route.useSearch();
  const linked = doors.find((door) => door.id === model);
  const [choice, setChoice] = useState(
    linked && modelDoors.includes(linked) ? linked.name : UNDECIDED,
  );
  const [color, setColor] = useState(linked?.finish ?? UNDECIDED);
  const [governorate, setGovernorate] = useState("");
  const [area, setArea] = useState("");
  const [link, setLink] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(submitQuote);
  const mutation = useMutation({
    mutationFn: async (data: z.output<typeof quoteSchema>) => {
      const result = await send({ data });
      if (!result.ok) throw new Error("not saved");
    },
    onSuccess: (_, data) => openWhatsapp(whatsappLink(quoteMessage(data))),
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = quoteSchema.safeParse({
      city: area === OTHER_AREA ? "" : area,
      ...Object.fromEntries(form),
      governorate,
      color: color === UNDECIDED ? "" : color,
      model: choice === UNDECIDED ? "" : choice,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    setLink(whatsappLink(quoteMessage(parsed.data)));
    mutation.mutate(parsed.data);
  };

  const invalid = (id: string) =>
    errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
  const field = "h-12 bg-background text-base md:text-base";

  return (
    <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_1.4fr] lg:py-20">
      <div>
        <h1 className="text-4xl leading-normal font-semibold">اطلب عرض سعر</h1>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
          عبّي التفاصيل، وبننقلك على واتساب برسالة جاهزة، وما عليك إلا تضغط إرسال.
        </p>
        <h2 className="mt-10 text-lg font-semibold">أو تواصل مباشرة</h2>
        <ul className="mt-3 space-y-1">
          {business.phones.map((phone) => (
            <li key={phone}>
              <a
                href={`tel:${phone}`}
                dir="ltr"
                className="inline-block py-2 text-lg font-medium hover:underline"
              >
                {phone}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-2 font-medium text-gold-deep hover:underline"
            >
              راسلنا على واتساب
            </a>
          </li>
        </ul>
        <p className="mt-4 text-muted-foreground">{business.location}</p>
        <p className="mt-1 text-muted-foreground">أوقات العمل: {business.hours}</p>
      </div>

      {mutation.isSuccess ? (
        <div role="status" className="surface self-start p-8">
          <h2 className="text-2xl font-semibold">وصل طلبك</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            بقي خطوة: أرسل الرسالة الجاهزة على واتساب عشان نرد عليك. إذا ما انفتح لوحده، اضغط الزر.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              className="h-12 bg-whatsapp px-6 text-base text-whatsapp-foreground hover:bg-whatsapp/90"
            >
              <a href={link} target="_blank" rel="noreferrer">
                <WhatsappIcon className="size-5" />
                افتح واتساب
              </a>
            </Button>
            <Button variant="outline" className="h-12 px-6" onClick={() => mutation.reset()}>
              إرسال طلب ثاني
            </Button>
          </div>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={submit}
          className="surface relative grid gap-6 p-5 sm:grid-cols-2 sm:p-8"
        >
          <Field id="name" label="الاسم" error={errors["name"]}>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              className={field}
              {...invalid("name")}
            />
          </Field>
          <Field id="phone" label="رقم الجوال" error={errors["phone"]}>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              className={`${field} text-end`}
              {...invalid("phone")}
            />
          </Field>
          <Field id="governorate" label="المحافظة" error={errors["governorate"]}>
            <Select
              dir="rtl"
              value={governorate}
              onValueChange={(value) => {
                setGovernorate(value);
                setArea("");
              }}
            >
              <SelectTrigger
                id="governorate"
                className={`${field} w-full`}
                {...invalid("governorate")}
              >
                <SelectValue placeholder="اختر المحافظة" />
              </SelectTrigger>
              <SelectContent>
                {governorates.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="space-y-3">
            <Field
              id={area === OTHER_AREA ? "area" : "city"}
              label="المنطقة"
              error={area === OTHER_AREA ? undefined : errors["city"]}
            >
              <Select dir="rtl" value={area} onValueChange={setArea} disabled={!governorate}>
                <SelectTrigger
                  id={area === OTHER_AREA ? "area" : "city"}
                  className={`${field} w-full`}
                  {...(area === OTHER_AREA ? {} : invalid("city"))}
                >
                  <SelectValue placeholder={governorate ? "اختر المنطقة" : "اختر المحافظة أولاً"} />
                </SelectTrigger>
                <SelectContent>
                  {[...(syria[governorate] ?? []), OTHER_AREA].map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            {area === OTHER_AREA && (
              <Field id="city" label="اسم منطقتك" error={errors["city"]}>
                <Input id="city" name="city" className={field} {...invalid("city")} />
              </Field>
            )}
          </div>
          <Field id="doorCount" label="عدد الأبواب" error={errors["doorCount"]}>
            <Input
              id="doorCount"
              name="doorCount"
              type="number"
              min={1}
              defaultValue={1}
              className={field}
              {...invalid("doorCount")}
            />
          </Field>
          <Field id="model" label="الموديل (اختياري)" error={errors["model"]}>
            <Select
              dir="rtl"
              value={choice}
              onValueChange={(name) => {
                setChoice(name);
                const finish = modelDoors.find((door) => door.name === name)?.finish;
                if (finish) setColor(finish);
              }}
            >
              <SelectTrigger id="model" className={`${field} w-full`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={UNDECIDED}>{UNDECIDED}</SelectItem>
                {modelDoors.map((door) => (
                  <SelectItem key={door.id} value={door.name}>
                    <bdi>{door.name}</bdi> - {door.finish}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium">لون الباب</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[{ name: UNDECIDED, wood: null }, ...doorColors].map(({ name, wood }) => (
                <label
                  key={name}
                  className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-input bg-background py-1.5 ps-2 pe-4 text-sm transition-colors hover:border-primary has-checked:border-primary has-checked:bg-accent has-focus-visible:outline-2 has-focus-visible:outline-ring"
                >
                  <input
                    type="radio"
                    name="color"
                    value={name}
                    checked={color === name}
                    onChange={() => setColor(name)}
                    className="sr-only"
                  />
                  {wood ? (
                    <span
                      className="size-7 rounded-full border border-input"
                      style={{
                        background: `repeating-linear-gradient(90deg, ${wood.base} 0 4px, color-mix(in oklab, ${wood.base} 78%, ${wood.grain}) 4px 6px)`,
                      }}
                    />
                  ) : (
                    <span className="size-7 rounded-full border border-dashed border-input" />
                  )}
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="sm:col-span-2">
            <Field id="notes" label="القياسات أو ملاحظات (اختياري)" error={errors["notes"]}>
              <Textarea
                id="notes"
                name="notes"
                rows={4}
                className="bg-background text-base md:text-base"
                {...invalid("notes")}
              />
            </Field>
          </div>
          <div className="absolute -start-[9999px]" aria-hidden="true">
            <label htmlFor="trap">اترك هذا الحقل فارغاً</label>
            <input id="trap" name="trap" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="sm:col-span-2">
            {mutation.isError && (
              <p role="alert" className="mb-4 text-destructive">
                ما انحفظ الطلب عندنا. حاول مرة ثانية، أو{" "}
                <a href={link} target="_blank" rel="noreferrer" className="underline">
                  أرسل تفاصيلك على واتساب
                </a>
                .
              </p>
            )}
            <Button type="submit" disabled={mutation.isPending} className="h-12 px-8 text-base">
              {mutation.isPending ? "جاري الإرسال…" : "أرسل الطلب على واتساب"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
