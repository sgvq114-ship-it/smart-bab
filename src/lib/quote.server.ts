import { notifyOwner } from "@lovable.dev/email-js";
import type { z } from "zod";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import type { quoteSchema } from "./quote-schema";

export async function saveQuote(quote: z.output<typeof quoteSchema>): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("quote_requests").insert({
    id,
    name: quote.name,
    phone: quote.phone,
    governorate: quote.governorate,
    city: quote.city,
    door_count: quote.doorCount,
    color: quote.color || null,
    finish: quote.model || null,
    notes: quote.notes || null,
  });
  if (error) {
    console.error("quote request insert failed", error.message);
    return { ok: false };
  }
  if (quote.trap) return { ok: true };

  await notifyOwner(
    {
      subject: "طلب عرض سعر جديد - سمارت باب",
      text: [
        `الاسم: ${quote.name}`,
        `الجوال: ${quote.phone}`,
        `المنطقة: ${quote.governorate} - ${quote.city}`,
        `عدد الأبواب: ${quote.doorCount}`,
        `اللون: ${quote.color || "غير محدد"}`,
        `الموديل: ${quote.model || "غير محدد"}`,
        `ملاحظات: ${quote.notes || "لا يوجد"}`,
      ].join("\n"),
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
  );
  return { ok: true };
}
