import { GatewayError } from "@lovable.dev/ai-gateway";
import { createFileRoute } from "@tanstack/react-router";

import { chatSchema } from "@/lib/advisor-schema";

export const Route = createFileRoute("/api/advisor")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = chatSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
        try {
          const { answerVisitor } = await import("@/lib/advisor.server");
          return new Response(await answerVisitor(parsed.data.messages), {
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
          });
        } catch (error) {
          console.error("advisor failed", error instanceof GatewayError ? error.code : "", error);
          return Response.json({ error: "unavailable" }, { status: 503 });
        }
      },
    },
  },
});
