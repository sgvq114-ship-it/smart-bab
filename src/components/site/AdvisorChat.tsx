import { ArrowUp, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import symbol from "@/assets/smartbab-symbol.png.asset.json";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { MAX_HISTORY, MAX_QUESTION, type ChatTurn } from "@/lib/advisor-schema";
import { whatsappLink } from "@/lib/business";

const suggestions = [
  "أي لون يناسب بيت مودرن؟",
  "هل الباب يناسب الحمام؟",
  "كيف أقيس فتحة الباب؟",
  "كم سعر الباب؟",
];

type Status = "ready" | "submitted" | "streaming" | "error";

export default function AdvisorChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [status, setStatus] = useState<Status>("ready");
  const busy = status === "submitted" || status === "streaming";

  const focusInput = () => panel.current?.querySelector("textarea")?.focus();
  useEffect(() => {
    if (open) focusInput();
  }, [open]);

  const ask = async (question: string) => {
    const text = question.trim().slice(0, MAX_QUESTION);
    if (!text || busy) return;
    const history: ChatTurn[] = [...turns, { role: "user", text }];
    setTurns(history);
    setStatus("submitted");
    focusInput();
    const controller = new AbortController();
    request.current = controller;
    let answer = "";
    try {
      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error(`advisor ${response.status}`);
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += value;
        setStatus("streaming");
        setTurns([...history, { role: "assistant", text: answer }]);
      }
      if (!answer) throw new Error("empty answer");
      setStatus("ready");
    } catch {
      setStatus(controller.signal.aborted ? "ready" : "error");
    }
  };

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="مستشار سمارت باب"
      hidden={!open}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="fixed inset-x-3 top-20 bottom-3 z-50 flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl [&[hidden]]:hidden sm:inset-x-auto sm:top-auto sm:bottom-6 sm:left-6 sm:h-[min(40rem,calc(100svh-7rem))] sm:w-[25rem]"
    >
      <div className="flex items-center gap-3 border-b border-border p-4">
        <img src={symbol.url} alt="" width={485} height={545} className="h-10 w-auto" />
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">مستشار سمارت باب</h2>
          <p className="text-xs text-muted-foreground">مساعد ذكاء اصطناعي، يجاوبك بأي وقت</p>
        </div>
        <button
          type="button"
          aria-label="إغلاق المحادثة"
          onClick={onClose}
          className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-secondary"
        >
          <X className="size-5" />
        </button>
      </div>

      <Conversation className="min-h-0" dir="rtl">
        <ConversationContent className="gap-5">
          {turns.length === 0 && (
            <div>
              <p className="leading-relaxed">أهلاً فيك! اسألني عن الألوان أو القياس أو الكفالة.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => void ask(item)}
                    className="cursor-pointer rounded-full border border-input px-4 py-2.5 text-sm transition-colors hover:border-primary hover:text-primary"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
          {turns.map((turn, index) => (
            <Message
              key={index}
              from={turn.role}
              className={turn.role === "user" ? "mr-auto ml-0" : ""}
            >
              <MessageContent className="text-[0.95rem] leading-relaxed group-[.is-user]:mr-auto group-[.is-user]:ml-0 group-[.is-user]:rounded-2xl group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                {turn.role === "user" ? (
                  turn.text
                ) : (
                  <MessageResponse linkSafety={{ enabled: false }}>{turn.text}</MessageResponse>
                )}
              </MessageContent>
            </Message>
          ))}
          {status === "submitted" && <Shimmer className="text-sm">يكتب لك الرد…</Shimmer>}
          {status === "error" && (
            <p role="alert" className="text-sm leading-relaxed text-destructive">
              ما قدرت أرد عليك الحين. جرّب مرة ثانية أو{" "}
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="underline">
                راسلنا على واتساب
              </a>
              .
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton aria-label="انزل لآخر رسالة" />
      </Conversation>

      <div className="p-3">
        <PromptInput
          onSubmit={({ text }) => {
            void ask(text);
          }}
        >
          <PromptInputTextarea
            aria-label="سؤالك"
            placeholder="اكتب سؤالك هنا"
            maxLength={MAX_QUESTION}
            className="min-h-12 text-base"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit
              status={status}
              onStop={() => request.current?.abort()}
              aria-label={busy ? "إيقاف الرد" : "إرسال"}
              className="size-10 rounded-full"
            >
              {busy ? <Square className="size-4" /> : <ArrowUp className="size-5" />}
            </PromptInputSubmit>
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
