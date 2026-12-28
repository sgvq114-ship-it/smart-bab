import { createServerFn } from "@tanstack/react-start";

import { quoteSchema } from "./quote-schema";

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => quoteSchema.parse(data))
  .handler(async ({ data }) => {
    const { saveQuote } = await import("./quote.server");
    return saveQuote(data);
  });
