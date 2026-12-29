import { z } from "zod";

export const MAX_HISTORY = 20;
export const MAX_QUESTION = 1000;

export const chatSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().min(1).max(8000) }))
    .min(1)
    .max(MAX_HISTORY)
    .refine((turns) => {
      const last = turns.at(-1);
      return last?.role === "user" && last.text.length <= MAX_QUESTION;
    }),
});

export type ChatTurn = z.output<typeof chatSchema>["messages"][number];
