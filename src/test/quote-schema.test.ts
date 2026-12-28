import { describe, expect, it } from "vitest";

import { quoteSchema } from "@/lib/quote-schema";

const valid = {
  name: "أحمد",
  phone: "٠٩٤٠ ٩٥٦ ٢٠٩",
  city: "درعا",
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
});
