import { z } from "zod";

import { governorates } from "./syria";

const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

/** Keeps digits and a leading +, and accepts numbers typed with Arabic digits. */
export function normalizePhone(value: string): string {
  const latin = value.replace(/[٠-٩]/g, (digit) => String(arabicDigits.indexOf(digit)));
  return latin.trim().replace(/[^\d+]/g, "");
}

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسمك").max(100, "الاسم طويل جداً"),
  phone: z
    .string()
    .transform(normalizePhone)
    .pipe(z.string().regex(/^\+?\d{8,15}$/, "اكتب رقم جوال صحيح")),
  governorate: z.string().refine((value) => governorates.includes(value), "اختر المحافظة"),
  city: z.string().trim().min(2, "اختر المنطقة").max(80, "اسم المنطقة طويل جداً"),
  doorCount: z.coerce
    .number("اكتب عدد الأبواب")
    .int("اكتب رقماً صحيحاً")
    .min(1, "أقل عدد باب واحد")
    .max(10000, "العدد كبير جداً"),
  color: z.string().trim().max(100),
  model: z.string().trim().max(100),
  notes: z.string().trim().max(1000, "الملاحظات طويلة جداً"),
  trap: z.string().max(200),
});
