import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/lib/business";
import { quoteMessage } from "@/lib/quote-message";
import { quoteSchema } from "@/lib/quote-schema";

const valid = {
  name: "أحمد",
  phone: "٠٩٤٠ ٩٥٦ ٢٠٩",
  governorate: "درعا",
  city: "إنخل",
  color: "جوزي",
  doorCount: "3",
  model: "",
  notes: "",
  trap: "",
};

describe("quote request", () => {
  it("accepts a local number typed with Arabic digits", () => {
    expect(quoteSchema.parse(valid)).toMatchObject({ phone: "0940956209", doorCount: 3 });
  });
  it("refuses a request without a usable phone number", () => {
    expect(quoteSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
  });
  it("refuses a request without a Syrian governorate", () => {
    expect(quoteSchema.safeParse({ ...valid, governorate: "" }).success).toBe(false);
  });
  it("sends the customer's region, colour and door count to our WhatsApp", () => {
    const link = new URL(whatsappLink(quoteMessage(quoteSchema.parse(valid))));
    expect(link.pathname).toBe("/963940956209");
    const text = link.searchParams.get("text");
    expect(text).toContain("المنطقة: درعا - إنخل");
    expect(text).toContain("اللون: جوزي");
    expect(text).toContain("عدد الأبواب: 3");
  });
});
