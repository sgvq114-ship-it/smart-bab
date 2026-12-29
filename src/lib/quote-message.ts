import type { z } from "zod";

import type { quoteSchema } from "./quote-schema";

/** The WhatsApp message a customer sends us after filling in the quote form. */
export function quoteMessage(quote: z.output<typeof quoteSchema>): string {
  return [
    "مرحباً سمارت باب، حاب أستفسر عن الأبواب وأطلب عرض سعر. هذي تفاصيلي:",
    "",
    `الاسم: ${quote.name}`,
    `رقم الجوال: ${quote.phone}`,
    `المنطقة: ${quote.governorate} - ${quote.city}`,
    `عدد الأبواب: ${quote.doorCount}`,
    `اللون: ${quote.color || "محتاج مساعدتكم بالاختيار"}`,
    ...(quote.model ? [`الموديل: ${quote.model}`] : []),
    ...(quote.notes ? [`القياسات والملاحظات: ${quote.notes}`] : []),
    "",
    "بانتظار ردكم، وشكراً لكم.",
  ].join("\n");
}
