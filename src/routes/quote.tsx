import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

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
import { doors } from "@/lib/doors";
import { quoteSchema } from "@/lib/quote-schema";
import { submitQuote } from "@/lib/quote.functions";

const title = "اطلب عرض سعر | سمارت باب";
const description = "أرسل عدد الأبواب والموديل ومدينتك، ويتواصل معك فريق سمارت باب.";
const UNDECIDED = "لم أقرر بعد";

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
  const initial = doors.find((door) => door.id === model)?.name ?? UNDECIDED;
  const [choice, setChoice] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(submitQuote);
  const mutation = useMutation({
    mutationFn: async (data: z.output<typeof quoteSchema>) => {
      const result = await send({ data });
      if (!result.ok) throw new Error("not saved");
    },
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = quoteSchema.safeParse({
      ...Object.fromEntries(form),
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
    mutation.mutate(parsed.data);
  };

  const invalid = (id: string) =>
    errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
  const field = "h-12 bg-card text-base md:text-base";

  return (
    <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_1.4fr] lg:py-20">
      <div>
        <h1 className="text-4xl leading-normal font-semibold">اطلب عرض سعر</h1>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
          اكتب بياناتك وعدد الأبواب، ونتواصل معك على رقمك.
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
      </div>

      {mutation.isSuccess ? (
        <div role="status" className="self-start border-s-4 border-primary bg-card p-8">
          <h2 className="text-2xl font-semibold">وصل طلبك</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            سجلنا بياناتك، وبنتواصل معك على الرقم اللي كتبته.
          </p>
          <Button variant="outline" className="mt-6 h-11" onClick={() => mutation.reset()}>
            إرسال طلب ثاني
          </Button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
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
          <Field id="city" label="المدينة" error={errors["city"]}>
            <Input
              id="city"
              name="city"
              autoComplete="address-level2"
              className={field}
              {...invalid("city")}
            />
          </Field>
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
          <div className="sm:col-span-2">
            <Field id="model" label="الموديل" error={errors["model"]}>
              <Select dir="rtl" value={choice} onValueChange={setChoice}>
                <SelectTrigger id="model" className={`${field} w-full`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNDECIDED}>{UNDECIDED}</SelectItem>
                  {doors.map((door) => (
                    <SelectItem key={door.id} value={door.name}>
                      <bdi>{door.name}</bdi> - {door.finish}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="notes" label="القياسات أو ملاحظات (اختياري)" error={errors["notes"]}>
              <Textarea
                id="notes"
                name="notes"
                rows={4}
                className="bg-card text-base md:text-base"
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
                ما وصل الطلب. حاول مرة ثانية أو راسلنا على واتساب.
              </p>
            )}
            <Button type="submit" disabled={mutation.isPending} className="h-12 px-8 text-base">
              {mutation.isPending ? "جاري الإرسال…" : "أرسل الطلب"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
